import { AboutService } from './../../core/services/about.service';
import { Meta, Title } from '@angular/platform-browser';
import { TranslatedPipe } from './../../core/pipes/translate.pipe';
import { AfterViewChecked, Component, ElementRef, inject, PLATFORM_ID, signal, ViewChild, WritableSignal } from '@angular/core';
import { IAbout } from '../../core/interfaces/iabout';
import { Subscription, takeUntil } from 'rxjs';
import { CommonModule } from '@angular/common';
import { ReloadableComponent } from '../reloadable/reloadable.component';
import { HttpErrorResponse } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { GalleryService } from '../../core/services/gallery.service';
import { IGalleryImage } from '../../core/interfaces/igallery-image';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, TranslatedPipe],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent extends ReloadableComponent implements AfterViewChecked {

    private readonly AboutService = inject(AboutService);
    private readonly galleryService = inject(GalleryService);

    aboutdataData: WritableSignal<IAbout | null> = signal(null);
    readonly galleryImages = signal<IGalleryImage[]>([]);
    fishingTripsCount = signal(0);
    customersCount = signal(0);

    @ViewChild('statsSection') statsSection?: ElementRef<HTMLElement>;

    private readonly platformId = inject(PLATFORM_ID);
    private statsObserver?: IntersectionObserver;
    private statsStarted = false;



    private readonly meta=inject(Meta);
    private readonly title=inject(Title);


      ngOnInit(): void {
      this.loadData();
      this.onReload(() => this.loadData())
      this.LoadDataSeo();
      }
      ngAfterViewChecked(): void {
        if (!isPlatformBrowser(this.platformId) || !this.statsSection || this.statsObserver) {
          return;
        }

        this.observeStatsSection();
      }

      override ngOnDestroy(): void {
        this.statsObserver?.disconnect();
        super.ngOnDestroy();
      }

      private observeStatsSection(): void {
        const element = this.statsSection?.nativeElement;
        if (!element) {
          return;
        }

        this.statsObserver = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting && !this.statsStarted) {
              this.statsStarted = true;
              this.animateStats();
              this.statsObserver?.disconnect();
            }
          },
          { threshold: 0.35 }
        );

        this.statsObserver.observe(element);
      }

      private animateStats(): void {
        const duration = 3600;
        const startTime = performance.now();
        const fishingTripsTarget = 850;
        const customersTarget = 3500;

        const animate = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const easedProgress = 1 - Math.pow(1 - progress, 3);

          this.fishingTripsCount.set(Math.round(fishingTripsTarget * easedProgress));
          this.customersCount.set(Math.round(customersTarget * easedProgress));

          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        };

        requestAnimationFrame(animate);
      }
      LoadDataSeo() {

        // 🔹 Remove old meta tags
        this.meta.removeTag("name='description'");
        this.meta.removeTag("name='keywords'");
        this.meta.removeTag("property='og:title'");
        this.meta.removeTag("property='og:description'");
        this.meta.removeTag("property='og:type'");
        this.meta.removeTag("property='og:url'");
        this.meta.removeTag("property='og:image'");
        this.meta.removeTag("name='twitter:card'");
        this.meta.removeTag("name='twitter:title'");
        this.meta.removeTag("name='twitter:description'");
        this.meta.removeTag("name='twitter:image'");
        this.meta.removeTag("rel='canonical'");
      
        // 🔹 Title
        this.title.setTitle(
          'About Us | Trophy Catch - Fishing Adventures in the Red Sea'
        );
      
        // 🔹 Meta Description
        this.meta.updateTag({
          name: 'description',
          content:
            'Learn about Trophy Catch, a fishing trip company in the Red Sea. We create unforgettable fishing adventures with experienced crews and modern equipment.'
        });
      
        // 🔹 Keywords
        this.meta.updateTag({
          name: 'keywords',
          content:
            'Trophy Catch, about us, Red Sea fishing, fishing trips Egypt, deep sea fishing, fishing adventures, Hurghada fishing'
        });
      
        // 🔹 Open Graph
        this.meta.updateTag({
          property: 'og:title',
          content: 'About Trophy Catch | Red Sea Fishing Adventures'
        });
      
        this.meta.updateTag({
          property: 'og:description',
          content:
            'Discover Trophy Catch and our mission to provide exceptional fishing adventures in the Red Sea. Meet our crew and explore unforgettable fishing trips.'
        });
      
        this.meta.updateTag({
          property: 'og:type',
          content: 'website'
        });
      
        this.meta.updateTag({
          property: 'og:url',
          content: 'https://trophycatch.com/about'
        });
      
        this.meta.updateTag({
          property: 'og:image',
          content: 'https://trophycatch.com/assets/images/TrophyLogo.gif'
        });
      
        // 🔹 Twitter Card
        this.meta.updateTag({
          name: 'twitter:card',
          content: 'summary_large_image'
        });
      
        this.meta.updateTag({
          name: 'twitter:title',
          content: 'About Trophy Catch | Red Sea Fishing Adventures'
        });
      
        this.meta.updateTag({
          name: 'twitter:description',
          content:
            'Explore Trophy Catch – your trusted partner for fishing trips and unforgettable Red Sea adventures.'
        });
      
        this.meta.updateTag({
          name: 'twitter:image',
          content: 'https://trophycatch.com/assets/images/TrophyLogo.gif'
        });
      
        // 🔹 Canonical
        this.meta.updateTag({
          rel: 'canonical',
          href: 'https://trophycatch.com/about'
        });
      }
      
    // ========================
    // Load About Data
    // ========================
    loadData() {
      this.AboutService.getAboutData()
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: (res) => {
              this.aboutdataData.set(res);
           
            },
            error: (err: HttpErrorResponse) => {
              console.log(err.message);
            }
          });

      this.galleryService.getImages(1, 1)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: response => this.galleryImages.set(response.data),
          error: (error: HttpErrorResponse) => console.error('Could not load the gallery photo for the about page.', error)
        });
    }

    // ========================
    // Load About Team Data
    // ========================



}
