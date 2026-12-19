import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { interval, Subject, takeUntil } from 'rxjs';
import { TranslatedPipe } from '../../core/pipes/translate.pipe';

@Component({
  selector: 'app-home-reviews',
  standalone: true,
  imports: [CommonModule, TranslatedPipe],
  templateUrl: './home-reviews.component.html',
  styleUrl: './home-reviews.component.css'
})
export class HomeReviewsComponent implements OnInit, OnDestroy {
  readonly reviewKeys = ['ONE', 'TWO', 'THREE'];
  readonly reviewStars = [1, 2, 3, 4, 5];
  readonly reviewPhotos = [
    'assets/images/face1.png',
    'assets/images/face2.png',
    'assets/images/face3.png'
  ];
  activeReviewIndex = signal(0);

  private readonly destroy$ = new Subject<void>();
  private isRotationPaused = false;
  private readonly isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    if (!this.isBrowser || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    interval(7000)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        if (!this.isRotationPaused) this.showNext();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  showNext(): void {
    this.activeReviewIndex.update(index => (index + 1) % this.reviewKeys.length);
  }

  showPrevious(): void {
    this.activeReviewIndex.update(index => (index - 1 + this.reviewKeys.length) % this.reviewKeys.length);
  }

  selectReview(index: number): void {
    if (index >= 0 && index < this.reviewKeys.length) {
      this.activeReviewIndex.set(index);
    }
  }

  pauseRotation(): void {
    this.isRotationPaused = true;
  }

  resumeRotation(event?: FocusEvent): void {
    const carousel = event?.currentTarget as HTMLElement | undefined;
    if (carousel?.contains(event?.relatedTarget as Node | null)) return;
    this.isRotationPaused = false;
  }
}
