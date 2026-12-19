import { Component, HostListener, inject } from '@angular/core';
import { TranslatedPipe } from '../../core/pipes/translate.pipe';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [TranslatedPipe],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.css'
})
export class GalleryComponent {
  readonly translations = inject(TranslationService);
  readonly language = this.translations.lang;
  selectedIndex: number | null = null;
  visibleCount = 18;

  readonly photos = [
    'WhatsApp Image 2026-12-15 at 2.01.39 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.01.39 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.01.40 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.01.40 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.01.41 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.01.41 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.01.42 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.01.42 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.01.43 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.01.43 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.01.44 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.01.45 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.01.45 PM (2).jpeg',
    'WhatsApp Image 2026-12-15 at 2.01.45 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.00 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.01 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.02 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.02 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.03 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.05 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.05 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.06 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.06 PM (2).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.06 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.07 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.07 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.08 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.08 PM (2).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.08 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.09 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.10 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.11 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.12 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.12 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.13 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.15 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.16 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.16 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.17 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.17 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.18 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.19 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.24 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.25 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.26 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.27 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.27 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.28 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.29 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.29 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.30 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.30 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.31 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.32 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.33 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.36 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.40 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.41 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.41 PM (2).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.41 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.42 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.42 PM (2).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.42 PM (3).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.42 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.43 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.43 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.44 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.44 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.45 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.45 PM (2).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.45 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.46 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.46 PM (2).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.46 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.47 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.48 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.48 PM (2).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.48 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.49 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.50 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.50 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.51 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.51 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.52 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.52 PM (2).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.52 PM.jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.53 PM (1).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.53 PM (2).jpeg',
    'WhatsApp Image 2026-12-15 at 2.03.53 PM.jpeg'
  ];

  get photoUrl(): string {
    return this.selectedIndex === null ? '' : `assets/images/gallery/${encodeURI(this.photos[this.selectedIndex])}`;
  }

  open(index: number): void {
    this.selectedIndex = index;
  }

  close(): void {
    this.selectedIndex = null;
  }

  previous(): void {
    if (this.selectedIndex !== null) {
      this.selectedIndex = (this.selectedIndex - 1 + this.photos.length) % this.photos.length;
    }
  }

  next(): void {
    if (this.selectedIndex !== null) {
      this.selectedIndex = (this.selectedIndex + 1) % this.photos.length;
    }
  }

  loadMore(): void {
    this.visibleCount = Math.min(this.visibleCount + 18, this.photos.length);
  }

  @HostListener('document:keydown', ['$event'])
  handleKeydown(event: KeyboardEvent): void {
    if (this.selectedIndex === null) return;
    if (event.key === 'Escape') this.close();
    if (event.key === 'ArrowLeft') this.previous();
    if (event.key === 'ArrowRight') this.next();
  }
}
