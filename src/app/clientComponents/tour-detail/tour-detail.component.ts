import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, OnDestroy, OnInit, PLATFORM_ID, signal, WritableSignal } from '@angular/core';
import { IDetailedTour } from '../../core/interfaces/itour';
import { Subscription, switchMap, takeUntil } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { TourService } from '../../core/services/tour.service';
import { HttpErrorResponse } from '@angular/common/http';
import { EmailService } from '../../core/services/email.service';
import { FormBuilder, FormGroup, Validators,ReactiveFormsModule } from '@angular/forms';
import { CommonModule, isPlatformBrowser } from "@angular/common";
import { ToastrService } from 'ngx-toastr';
import { SafeUrlPipe } from '../../core/pipes/safe-url.pipe';
import { DomSanitizer, Meta, Title } from '@angular/platform-browser';
import { ReloadableComponent } from '../reloadable/reloadable.component';
import { TranslatedPipe } from '../../core/pipes/translate.pipe';
import { TranslationService } from '../../core/services/translation.service';
import { register } from 'swiper/element/bundle';

register();

@Component({
  selector: 'app-tour-detail',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SafeUrlPipe, TranslatedPipe],
  templateUrl: './tour-detail.component.html',
    schemas: [CUSTOM_ELEMENTS_SCHEMA],   // ← ← المهم هنا
  
  styleUrl: './tour-detail.component.css'
})
export class TOurDetailComponent  extends ReloadableComponent  {

  DetailedTour: WritableSignal<IDetailedTour | null> = signal(null);
  currentCarouselIndex = signal(0);
  selectedCurrency: 'USD' | 'EUR' = 'USD';
  displayedPrice = signal(0);

  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly TourService = inject(TourService);
  private readonly emailService = inject(EmailService);
  private readonly activeRoute = inject(ActivatedRoute);
  private readonly titleService = inject(Title);
  private readonly fb = inject(FormBuilder);
  private readonly toasterService = inject(ToastrService);
  private readonly metaService = inject(Meta);
  private readonly translationService = inject(TranslationService);
  private hasAnimated = false;
  private priceAnimationRun = 0;
  private pricePollingInterval: ReturnType<typeof setInterval> | null = null;
  private priceAnimationTimeout: ReturnType<typeof setTimeout> | null = null;
  private priceObserver: IntersectionObserver | null = null;

  BookingForm: FormGroup = this.fb.group({
    FullName: ['', [Validators.required, Validators.minLength(3)]],
    EmailAddress: ['', [Validators.required, Validators.email]],
    Message: ['', Validators.required],
    BookingDate: ['', Validators.required],
    AdultsNumber: [1, Validators.required],
    ChildernNumber: [0, Validators.required],
    HotelName: [''],
    RoomNumber: [1],
    FK_TourId: [''],
    FullTourName: ['']
  });

  ngOnInit(): void {
    this.loadData();
    this.onReload(() => this.loadData());
  }

  private loadData(): void {
    this.activeRoute.paramMap
      .pipe(
        switchMap(params => {
          const slug = params.get('slug') ?? '';
  
          // Fallback title (لو لسه الداتا مجتش)
          const formattedTitle = slug.replace(/-/g, ' ');
          this.titleService.setTitle(`${formattedTitle} | Trophy Catch | Hurghada Tours, Excursions & Egypt Travel Adventures`);
  
          return this.TourService.getDetaildedTOur(slug);
        }),
        takeUntil(this.destroy$)
      )
      .subscribe({
        next: (res: IDetailedTour) => {
          this.DetailedTour.set(res);
          this.displayedPrice.set(this.getSelectedTourPrice());
  
          /* ===============================
             🔥 Dynamic SEO Starts Here
          =============================== */
  
          // 🔹 Title
          this.titleService.setTitle(
            `${res.titles} | ${res.destinationName} Tours | Trophy Catch | Hurghada Tours, Excursions & Egypt Travel Adventures`
          );
  
          // 🔹 Clear old meta (important for SPA)
          this.metaService.removeTag("name='description'");
          this.metaService.removeTag("name='keywords'");
  
          // 🔹 Meta Description
          this.metaService.updateTag({
            name: 'description',
            content:
              res.metaDescription ||
              `Book ${res.titles} with Trophy Catch | Hurghada Tours, Excursions & Egypt Travel Adventures. Enjoy unforgettable tours and excursions in ${res.destinationName}, Egypt.`
          });
  
          // 🔹 Meta Keywords
          this.metaService.updateTag({
            name: 'keywords',
            content:
              res.metaKeyWords ||
              `${res.titles}, ${res.destinationName} tours, Egypt excursions, Trophy Catch | Hurghada Tours, Excursions & Egypt Travel Adventures`
          });
  
          // 🔹 Open Graph (SEO + Social)
          this.metaService.updateTag({
            property: 'og:title',
            content: `${res.titles} | Trophy Catch | Hurghada Tours, Excursions & Egypt Travel Adventures`
          });
  
          this.metaService.updateTag({
            property: 'og:description',
            content: res.metaDescription
          });
  
          this.metaService.updateTag({
            property: 'og:image',
            content: res.imageCover
          });
  
          this.metaService.updateTag({
            property: 'og:type',
            content: 'article'
          });
  
          this.metaService.updateTag({
            property: 'og:url',
            content: `https://toppickstravels.com/tours/${res.slug}`
          });
  
          /* ===============================
             🔥 End Dynamic SEO
          =============================== */
        },
        error: (err: any) => console.error(err)
      });
  }
  
  override ngOnDestroy(): void {
    if (this.pricePollingInterval) clearInterval(this.pricePollingInterval);
    if (this.priceAnimationTimeout) clearTimeout(this.priceAnimationTimeout);
    this.priceObserver?.disconnect();
    super.ngOnDestroy();
  }

  selectCurrency(currency: 'USD' | 'EUR'): void {
    this.selectedCurrency = currency;
    this.priceAnimationRun++;
    this.displayedPrice.set(this.getSelectedTourPrice());
  }

  getDurationType(): string {
    const tour = this.DetailedTour();
    if (!tour) return '';
    if (tour.durationType) return tour.durationType;

    const translations = tour.translations ?? [];
    const currentLanguage = this.translationService.lang();
    return translations.find(item => item.language.toLowerCase() === currentLanguage)?.durationType
      || translations.find(item => item.language.toLowerCase() === 'en')?.durationType
      || translations.find(item => item.durationType)?.durationType
      || this.translationService.t('TOUR.HOURS');
  }

  private getSelectedTourPrice(): number {
    const tour = this.DetailedTour();
    if (!tour) return 0;
    return this.selectedCurrency === 'USD'
      ? tour.priceDollar ?? 0
      : tour.priceEuro ?? tour.price ?? 0;
  }

  private waitForDataAndAnimatePrice(): void {
    this.pricePollingInterval = setInterval(() => {
      if (this.getSelectedTourPrice() > 0) {
        this.clearPriceAnimationWait();
        this.startPriceAnimation();
      }
    }, 100);

    this.priceAnimationTimeout = setTimeout(() => {
      this.clearPriceAnimationWait();
      if (this.DetailedTour()) this.startPriceAnimation();
    }, 5000);
  }

  private clearPriceAnimationWait(): void {
    if (this.pricePollingInterval) {
      clearInterval(this.pricePollingInterval);
      this.pricePollingInterval = null;
    }
    if (this.priceAnimationTimeout) {
      clearTimeout(this.priceAnimationTimeout);
      this.priceAnimationTimeout = null;
    }
  }

  private startPriceAnimation(): void {
    if (!this.isBrowser || this.hasAnimated) return;

    const header = document.querySelector('.lux-header') as HTMLElement | null;
    if (!header) return;

    const animationRun = ++this.priceAnimationRun;
    this.priceObserver = new IntersectionObserver(entries => {
      if (!entries[0]?.isIntersecting || this.hasAnimated) return;
      if (animationRun !== this.priceAnimationRun) {
        this.priceObserver?.disconnect();
        return;
      }

      this.hasAnimated = true;
      header.classList.add('show');

      const finalValue = this.getSelectedTourPrice();
      const duration = 2200;
      const start = performance.now();

      const animate = (time: number) => {
        if (animationRun !== this.priceAnimationRun) return;

        const progress = Math.min((time - start) / duration, 1);
        const ease = progress * progress * (3 - 2 * progress);
        this.displayedPrice.set(Math.floor(ease * finalValue));

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          this.displayedPrice.set(finalValue);
          document.getElementById('priceValue')?.classList.add('pulse-once');
        }
      };

      requestAnimationFrame(animate);
      this.priceObserver?.disconnect();
    });

    this.priceObserver.observe(header);
  }

  // دالة للمساعدة في تقسيم النص للـ highlights
  splitHighlightText(text: string): { title: string, description: string } {
    const parts = text.split(' - ');
    return {
      title: parts[0] || '',
      description: parts[1] || ''
    };
  }

  // دالة للمساعدة في تقسيم النص للـ included/not included items
  splitItemText(text: string): { title: string, description: string } {
    const parts = text.split(' - ');
    return {
      title: parts[0] || '',
      description: parts[1] || ''
    };
  }
  getVideoEmbedUrl(): string {
    const link = this.DetailedTour()?.linkVideo;
    if (!link) return '';

    const match = link.match(/instagram\.com\/(?:reel|reels|p|tv)\/([^/?]+)/);
    if (match) {
      const shortcode = match[1];
      return `https://www.instagram.com/reel/${shortcode}/embed/`;
    }

    return link;
  }

  // دوال الـ Carousel
  nextCarouselImage() {
    const tour = this.DetailedTour();
    if (tour && tour.tourImgs.length > 0) {
      this.currentCarouselIndex.set(
        (this.currentCarouselIndex() + 1) % tour.tourImgs.length
      );
    }
  }

  prevCarouselImage() {
    const tour = this.DetailedTour();
    if (tour && tour.tourImgs.length > 0) {
      this.currentCarouselIndex.set(
        (this.currentCarouselIndex() - 1 + tour.tourImgs.length) % tour.tourImgs.length
      );
    }
  }

  goToCarouselImage(index: number) {
    this.currentCarouselIndex.set(index);
  }

  // دوال الفورم
  onSubmitBooking(formData: any) {
    console.log('Booking submitted:', formData);
    // هنا سيتم إرسال البيانات للـ API
    alert(this.translationService.t('BOOKING.NOTIFICATIONS.ALERT_SUCCESS'));
  }



  FormSubmited():void{

    this.BookingForm.patchValue({
      FK_TourId:this.DetailedTour()?.id,
      FullTourName:this.DetailedTour()?.titles
    });


    if(this.BookingForm.valid){
      console.log(this.BookingForm.value);
      this.emailService.sendEmail(this.BookingForm.value).subscribe({
        next:(res)=>{
          console.log(res);
          this.toasterService.success(
            this.translationService.t('BOOKING.NOTIFICATIONS.SUCCESS'),
            this.translationService.t('BOOKING.NOTIFICATIONS.SUCCESS_TITLE')
          );
          this.BookingForm.reset();
        },
        error:(err:HttpErrorResponse)=>{
          console.log(err.message);
          this.toasterService.error(
            this.translationService.t('BOOKING.NOTIFICATIONS.ERROR'),
            this.translationService.t('BOOKING.NOTIFICATIONS.ERROR_TITLE')
          );
        }
      });
    }else{
      this.toasterService.error(
        this.translationService.t('BOOKING.NOTIFICATIONS.FORM_ERROR'),
        this.translationService.t('BOOKING.NOTIFICATIONS.FORM_ERROR_TITLE')
      );
    }
  }
  getLettersWithTransformation(title: string): any[] {
    if (!title) return [];
    const letters = title.split('');
    const n = letters.length;
    const totalAngle = 60; // in degrees, you can adjust
    const radius = 100; // in pixels, adjust as needed
    const startAngle = -totalAngle / 2;
    const angleStep = n > 1 ? totalAngle / (n - 1) : 0;
    return letters.map((letter, index) => {
      const angle = startAngle + index * angleStep;
      return {
        letter: letter,
        transform: `rotate(${angle}deg) translateY(${-radius}px) rotate(${-angle}deg)`
      };
    });
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    setTimeout(() => {
      const swiperEl = document.querySelector('.tourSwiper') as any;

      if (swiperEl?.swiper) {
        swiperEl.swiper.update();
        swiperEl.swiper.slideToLoop(0, 0);
        swiperEl.swiper.autoplay.start();
      } else if (swiperEl) {
        swiperEl.initialize();
      }
    }, 300);

    this.waitForDataAndAnimatePrice();
  }

}
