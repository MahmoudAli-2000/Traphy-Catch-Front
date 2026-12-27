import { Component, HostListener, inject, OnInit, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { GalleryService } from '../../core/services/gallery.service';
import { IGalleryImage } from '../../core/interfaces/igallery-image';
import { TranslatedPipe } from '../../core/pipes/translate.pipe';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [TranslatedPipe],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.css'
})
export class GalleryComponent implements OnInit {
  private readonly galleryService = inject(GalleryService);
  readonly translations = inject(TranslationService);
  readonly language = this.translations.lang;
  readonly photos = signal<IGalleryImage[]>([]);
  readonly isLoading = signal(false);
  readonly hasError = signal(false);
  readonly pageSize = 18;
  pageIndex = 0;
  totalCount = 0;
  selectedIndex: number | null = null;

  ngOnInit(): void {
    this.loadPhotos();
  }

  get photoUrl(): string {
    return this.selectedIndex === null ? '' : this.photos()[this.selectedIndex]?.imageUrl ?? '';
  }

  get canLoadMore(): boolean {
    return this.photos().length < this.totalCount;
  }

  loadPhotos(append = false): void {
    if (this.isLoading()) return;

    const requestedPage = append ? this.pageIndex + 1 : 1;
    this.isLoading.set(true);
    this.hasError.set(false);
    this.galleryService.getImages(requestedPage, this.pageSize, this.language()).subscribe({
      next: response => {
        this.photos.set(append ? [...this.photos(), ...response.data] : response.data);
        this.totalCount = response.count;
        this.pageIndex = requestedPage;
        this.isLoading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        console.error('Could not load gallery images.', error);
        this.hasError.set(true);
        this.isLoading.set(false);
      }
    });
  }

  open(index: number): void {
    this.selectedIndex = index;
  }

  close(): void {
    this.selectedIndex = null;
  }

  previous(): void {
    if (this.selectedIndex !== null && this.photos().length > 0) {
      this.selectedIndex = (this.selectedIndex - 1 + this.photos().length) % this.photos().length;
    }
  }

  next(): void {
    if (this.selectedIndex !== null && this.photos().length > 0) {
      this.selectedIndex = (this.selectedIndex + 1) % this.photos().length;
    }
  }

  loadMore(): void {
    this.loadPhotos(true);
  }

  @HostListener('document:keydown', ['$event'])
  handleKeydown(event: KeyboardEvent): void {
    if (this.selectedIndex === null) return;
    if (event.key === 'Escape') this.close();
    if (event.key === 'ArrowLeft') this.previous();
    if (event.key === 'ArrowRight') this.next();
  }
}
