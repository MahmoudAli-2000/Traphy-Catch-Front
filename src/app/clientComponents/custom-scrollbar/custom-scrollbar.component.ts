import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, HostListener, Inject, OnDestroy, OnInit, PLATFORM_ID, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-custom-scrollbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './custom-scrollbar.component.html',
  styleUrl: './custom-scrollbar.component.css'
})
export class CustomScrollbarComponent implements OnInit, OnDestroy {
  isEnabled = false;
  canScroll = false;
  isScrolling = false;
  isDragging = false;
  thumbTop = 30;
  lineFillHeight = 4;
  scrollPercent = 0;

  private minThumbTop = 30;
  private maxThumbTop = 30;
  private maxScrollTop = 0;
  private dragOffset = 0;
  private scrollEndTimer?: ReturnType<typeof setTimeout>;
  private motionPreference?: MediaQueryList;
  private readonly isBrowser: boolean;

  private readonly onMotionPreferenceChange = (event: MediaQueryListEvent): void => {
    this.isEnabled = !event.matches;
    this.syncScrollbarOverride();
    if (this.isEnabled) this.updateScrollPosition();
  };

  constructor(
    @Inject(PLATFORM_ID) platformId: object,
    private readonly renderer: Renderer2
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    if (!this.isBrowser) return;

    this.motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.motionPreference.addEventListener('change', this.onMotionPreferenceChange);
    this.isEnabled = !this.motionPreference.matches;
    this.syncScrollbarOverride();
    this.updateScrollPosition();
  }

  ngOnDestroy(): void {
    if (this.scrollEndTimer) clearTimeout(this.scrollEndTimer);
    this.motionPreference?.removeEventListener('change', this.onMotionPreferenceChange);
    if (this.isBrowser) {
      this.renderer.removeClass(document.documentElement, 'fishing-scrollbar-active');
    }
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (!this.isEnabled) return;

    this.updateScrollPosition();
    this.isScrolling = true;
    if (this.scrollEndTimer) clearTimeout(this.scrollEndTimer);
    this.scrollEndTimer = setTimeout(() => {
      this.isScrolling = false;
    }, 850);
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    if (this.isEnabled) this.updateScrollPosition();
  }

  @HostListener('keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (!this.isEnabled) return;

    const step = Math.max(80, window.innerHeight * 0.1);
    switch (event.key) {
      case 'ArrowDown':
        this.scrollBy(step);
        break;
      case 'ArrowUp':
        this.scrollBy(-step);
        break;
      case 'PageDown':
        this.scrollBy(window.innerHeight * 0.9);
        break;
      case 'PageUp':
        this.scrollBy(-window.innerHeight * 0.9);
        break;
      case 'Home':
        this.scrollTo(0);
        break;
      case 'End':
        this.scrollTo(this.maxScrollTop);
        break;
      default:
        return;
    }

    event.preventDefault();
  }

  startDrag(event: PointerEvent): void {
    if (event.button !== 0 && event.pointerType === 'mouse') return;

    event.preventDefault();
    this.isDragging = true;
    this.dragOffset = event.clientY - this.thumbTop;
    (event.currentTarget as HTMLButtonElement).setPointerCapture(event.pointerId);
  }

  drag(event: PointerEvent): void {
    if (!this.isDragging) return;

    const range = this.maxThumbTop - this.minThumbTop;
    const nextTop = this.clamp(event.clientY - this.dragOffset, this.minThumbTop, this.maxThumbTop);
    const progress = range > 0 ? (nextTop - this.minThumbTop) / range : 0;

    this.thumbTop = nextTop;
    this.updateLineFill();
    this.scrollPercent = Math.round(progress * 100);
    window.scrollTo({ top: progress * this.maxScrollTop, behavior: 'auto' });
  }

  endDrag(event: PointerEvent): void {
    if (!this.isDragging) return;

    this.isDragging = false;
    const target = event.currentTarget as HTMLButtonElement;
    if (target.hasPointerCapture(event.pointerId)) target.releasePointerCapture(event.pointerId);
  }

  private syncScrollbarOverride(): void {
    if (!this.isBrowser) return;

    const root = document.documentElement;
    if (this.isEnabled) {
      this.renderer.addClass(root, 'fishing-scrollbar-active');
    } else {
      this.renderer.removeClass(root, 'fishing-scrollbar-active');
    }
  }

  private updateScrollPosition(): void {
    const viewportHeight = window.innerHeight;
    this.maxScrollTop = Math.max(0, document.documentElement.scrollHeight - viewportHeight);
    this.canScroll = this.maxScrollTop > 0;
    this.maxThumbTop = Math.max(this.minThumbTop, viewportHeight - 50);

    const progress = this.maxScrollTop > 0
      ? this.clamp(window.scrollY / this.maxScrollTop, 0, 1)
      : 0;
    this.thumbTop = this.minThumbTop + progress * (this.maxThumbTop - this.minThumbTop);
    this.scrollPercent = Math.round(progress * 100);
    this.updateLineFill();
  }

  private updateLineFill(): void {
    this.lineFillHeight = Math.max(0, this.thumbTop - 26);
  }

  private scrollBy(distance: number): void {
    this.scrollTo(this.clamp(window.scrollY + distance, 0, this.maxScrollTop));
  }

  private scrollTo(top: number): void {
    window.scrollTo({ top, behavior: 'smooth' });
  }

  private clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max);
  }
}
