import { CattourService } from './../../core/services/cattour.service';
import {  ChangeDetectorRef, Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, HostListener, Inject, inject, OnDestroy, OnInit, PLATFORM_ID, signal, ViewChild, WritableSignal } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { DestnatoinService } from '../../core/services/destnatoin.service';
import { IDestnation } from '../../core/interfaces/idestnation';
import { Subscription, takeUntil } from 'rxjs';
import { TourService } from '../../core/services/tour.service';
import { ITour } from '../../core/interfaces/itour';
import { GalleryService } from '../../core/services/gallery.service';
import { IGalleryImage } from '../../core/interfaces/igallery-image';
import { HttpErrorResponse } from '@angular/common/http';
import { ICatTour } from '../../core/interfaces/icat-tour';
import { TermtextPipe } from '../../core/pipes/termtext.pipe';
import { CommonModule, isPlatformBrowser, NgClass } from '@angular/common';
import { ReloadableComponent } from '../reloadable/reloadable.component';
import { ReloadService } from '../../core/services/reload.service';
import { TranslatedPipe } from '../../core/pipes/translate.pipe';
import { HomeReviewsComponent } from '../home-reviews/home-reviews.component';
import { Meta, Title } from '@angular/platform-browser';
import { register } from 'swiper/element/bundle';

register();


register();

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, TranslatedPipe, CommonModule, HomeReviewsComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],   // ← ← المهم هنا

  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent  extends ReloadableComponent {
  
 constructor(
    ReloadService:ReloadService,
    @Inject(PLATFORM_ID) private platformId: object
  ) {
      super(ReloadService);
    }

    
  isBrowser = isPlatformBrowser(this.platformId);

  fishingMonths = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];
  selectedFishingMonth = 'Dec';

  fishingSpecies = [
    { nameKey: 'GT', methodKey: 'POPPING', color: 'silver', statuses: ['usually', 'peak', 'possible', 'usually', 'peak', 'peak', 'usually', 'possible', 'possible', 'usually', 'peak', 'peak'] },
    { nameKey: 'DOGTOOTH', methodKey: 'JIGGING_POPPING', color: 'slate', statuses: ['peak', 'usually', 'usually', 'possible', 'possible', 'possible', 'possible', 'possible', 'possible', 'usually', 'usually', 'peak'] },
    { nameKey: 'AMBERJACK', methodKey: 'JIGGING_DEEP_DROP', color: 'gold', statuses: ['usually', 'usually', 'peak', 'peak', 'usually', 'possible', 'possible', 'possible', 'usually', 'peak', 'peak', 'usually'] },
    { nameKey: 'YELLOWFIN', methodKey: 'TROLLING_POPPING', color: 'yellow', statuses: ['peak', 'peak', 'usually', 'usually', 'possible', 'rare', 'rare', 'rare', 'possible', 'rare', 'possible', 'usually'] },
    { nameKey: 'SAILFISH', methodKey: 'TROLLING', color: 'blue', statuses: ['rare', 'rare', 'rare', 'possible', 'usually', 'usually', 'usually', 'usually', 'peak', 'peak', 'usually', 'possible'] },
    { nameKey: 'MAHI_MAHI', methodKey: 'TROLLING', color: 'green', statuses: ['usually', 'usually', 'possible', 'possible', 'usually', 'peak', 'peak', 'peak', 'usually', 'usually', 'usually', 'usually'] },
    { nameKey: 'WAHOO', methodKey: 'TROLLING', color: 'azure', statuses: ['peak', 'peak', 'usually', 'usually', 'usually', 'usually', 'usually', 'usually', 'usually', 'usually', 'peak', 'peak'] },
    { nameKey: 'KINGFISH', methodKey: 'TROLLING', color: 'navy', statuses: ['peak', 'peak', 'usually', 'usually', 'possible', 'rare', 'rare', 'rare', 'possible', 'usually', 'peak', 'peak'] },
    { nameKey: 'BARRACUDA', methodKey: 'POPPING_TROLLING', color: 'copper', statuses: ['peak', 'usually', 'usually', 'usually', 'usually', 'usually', 'usually', 'usually', 'usually', 'usually', 'peak', 'peak'] },
    { nameKey: 'CORAL_GROUPER', methodKey: 'BOTTOM_JIGGING_DEEP', color: 'red', statuses: ['usually', 'usually', 'usually', 'usually', 'peak', 'peak', 'peak', 'peak', 'peak', 'usually', 'usually', 'usually'] },
    { nameKey: 'RED_SNAPPER', methodKey: 'BOTTOM_DEEP_DROP', color: 'pink', statuses: ['usually', 'usually', 'usually', 'usually', 'usually', 'peak', 'peak', 'peak', 'usually', 'usually', 'usually', 'usually'] },
    { nameKey: 'SPANGLED_EMPEROR', methodKey: 'BOTTOM_FISHING', color: 'bronze', statuses: ['usually', 'usually', 'usually', 'peak', 'peak', 'peak', 'usually', 'usually', 'usually', 'peak', 'peak', 'usually'] }
  ];

  selectFishingMonth(month: string): void {
    this.selectedFishingMonth = month;
  }

  getFishingMonthIndex(month: string): number {
    return this.fishingMonths.indexOf(month);
  }

  getFishingMonthName(month: string): string {
    const keys: Record<string, string> = {
      Jan: 'JAN', Feb: 'FEB', Mar: 'MAR', Apr: 'APR',
      May: 'MAY', Jun: 'JUN', Jul: 'JUL', Aug: 'AUG',
      Sep: 'SEP', Oct: 'OCT', Nov: 'NOV', Dec: 'DEC'
    };
    return keys[month] ?? month;
  }

  getPeakSpecies(): string[] {
    const monthIndex = this.getFishingMonthIndex(this.selectedFishingMonth);
    return this.fishingSpecies
      .filter(species => species.statuses[monthIndex] === 'peak')
      .map(species => species.nameKey);
  }

  private readonly destnationservice=inject(DestnatoinService);
  private readonly TourService=inject(TourService);
  private readonly CattourService=inject(CattourService)
  private readonly galleryService = inject(GalleryService);
  private readonly router=inject(Router);
  private readonly meta=inject(Meta);
  private readonly title=inject(Title);


  AllPopularToursList:WritableSignal<ITour[]>=signal([]);  
  TourSUbs:WritableSignal<Subscription|null>=signal(null);

  PopularDestanion:WritableSignal<IDestnation[]>=signal([]);
  destnationSUbs:WritableSignal<Subscription|null>=signal(null);

  AllPopularHurghadaCat:WritableSignal<ICatTour[]>=signal([]);  
  HurghdadaCatSbss:WritableSignal<Subscription|null>=signal(null);
  readonly galleryImages = signal<IGalleryImage[]>([]);

  ngOnInit(): void {
    this.LoadData();
    this.onReload(() => this.LoadData());
    this.LoadDataSeo();
   }

   LoadDataSeo(){
    this.meta.removeTag("name='description'");
    this.meta.removeTag("name='keywords'");
  
    // 🔹 Title (Brand + Location + Service)
    this.title.setTitle(
      'Trophy Catch | Hurghada Tours, Excursions & Egypt Travel Adventures'
    );
  
    // 🔹 Meta Description (Conversion + SEO)
    this.meta.updateTag({
      name: 'description',
      content:
        'Trophy Catch is your ultimate travel partner in Hurghada, offering thrilling tours, excursions, snorkeling adventures, desert safaris, and private transfers across Egypt. Plan your unforgettable holiday today!'
    });
  
    // 🔹 Keywords (Strong but not spammy)
    this.meta.updateTag({
      name: 'keywords',
      content:
        'Hurghada tours, Egypt excursions, Red Sea activities, Hurghada travel agency, desert safari Hurghada, snorkeling trips Egypt, Egypt day tours, Trophy Catch'
    });
  
    // 🔹 Open Graph (Social + SEO Boost)
    this.meta.updateTag({ property: 'og:title', content: 'Trophy Catch | Hurghada Tours & Egypt Excursions' });
    this.meta.updateTag({ property: 'og:description', content: 'Book the best tours, excursions, and Red Sea adventures in Hurghada with Trophy Catch. Trusted local travel experts.' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
};

   LoadData() {
    this.destnationservice.getAllDestnation()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: res => this.PopularDestanion.set(res.data),
        error: err => console.log(err.message)
      });
  
    this.TourService.getAllTours()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: res => this.AllPopularToursList.set(res.data),
        error: err => console.log(err.message)
      });
  
    this.CattourService.getAllCAtegorytours()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: res => this.AllPopularHurghadaCat.set(res.data),
        error: err => console.log(err.message)
      });

    this.galleryService.getImages(1, 5)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: response => this.galleryImages.set(response.data),
        error: (error: HttpErrorResponse) => console.error('Could not load gallery photos for the home page.', error)
      });
  }
  ;
  get HurghadaTours() {
    return this.AllPopularToursList().filter(t => 
      t.destinationName?.toLowerCase() === 'hurghada'
    );
  }
  @ViewChild('swiper', { static: false }) swiperEl!: ElementRef;
  @ViewChild('popularToursSwiper') private popularToursSwiper?: ElementRef;
  private popularToursSwiperInitialized = false;

  @ViewChild('heroVideo') heroVideo!: ElementRef<HTMLVideoElement>;
@ViewChild('fishingAboutParallax') private fishingAboutParallax?: ElementRef<HTMLElement>;
videoFallback = false;

ngAfterViewInit(): void {
  if (!this.isBrowser) return;

  const swiperEl = document.querySelector('.heroSwiper') as any;
  if (!swiperEl) throw new Error('Hero carousel element was not found.');

  Object.assign(swiperEl, {
    slidesPerView: 1,
    loop: true,
    speed: 1200,
    autoplay: {
      delay: 4500,
      disableOnInteraction: false
    },
    grabCursor: true,
    effect: 'creative',
    creativeEffect: {
      prev: {
        shadow: true,
        translate: [0, 0, -400]
      },
      next: {
        translate: ['100%', 0, 0]
      }
    }
  });

  swiperEl.initialize();
  this.updateFishingAboutParallax();
}

ngAfterViewChecked(): void {
  const swiperEl = this.popularToursSwiper?.nativeElement;
  const tourCount = this.AllPopularToursList().length;
  if (!this.isBrowser || !swiperEl || this.popularToursSwiperInitialized || tourCount === 0) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  Object.assign(swiperEl, {
    slidesPerView: 'auto',
    spaceBetween: 24,
    speed: 900,
    loop: tourCount > 3,
    rewind: tourCount > 1 && tourCount <= 3,
    grabCursor: true,
    keyboard: { enabled: true },
    navigation: true,
    pagination: { clickable: true },
    autoplay: !reduceMotion && tourCount > 1
      ? {
          delay: 3600,
          disableOnInteraction: false,
          pauseOnMouseEnter: true
        }
      : false
  });

  swiperEl.initialize();
  this.popularToursSwiperInitialized = true;
}

@HostListener('window:scroll')
onWindowScroll(): void {
  this.updateFishingAboutParallax();
}

@HostListener('window:resize')
onWindowResize(): void {
  this.updateFishingAboutParallax();
}

private updateFishingAboutParallax(): void {
  if (!this.isBrowser || !this.fishingAboutParallax) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const parallaxLayer = this.fishingAboutParallax.nativeElement;
  const section = parallaxLayer.parentElement;
  if (!section) throw new Error('Fishing about section was not found.');

  const sectionBounds = section.getBoundingClientRect();
  const sectionCenter = sectionBounds.top + sectionBounds.height / 2;
  const distanceFromCenter = window.innerHeight / 2 - sectionCenter;
  const offset = Math.max(-48, Math.min(48, distanceFromCenter * 0.08));
  parallaxLayer.style.setProperty('--parallax-offset', `${offset}px`);
}




}