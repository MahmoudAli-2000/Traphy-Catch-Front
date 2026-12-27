import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, ElementRef, inject, OnDestroy, OnInit, signal, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';
import { IGalleryImage } from '../../core/interfaces/igallery-image';
import { GalleryService } from '../../core/services/gallery.service';

@Component({
  selector: 'app-gallery-ad',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gallery-ad.component.html',
  styleUrl: './gallery-ad.component.css'
})
export class GalleryAdComponent implements OnInit, OnDestroy {
  @ViewChild('fileInput') private fileInput?: ElementRef<HTMLInputElement>;
  private readonly galleryService = inject(GalleryService);
  private readonly toaster = inject(ToastrService);
  readonly images = signal<IGalleryImage[]>([]);
  readonly selectedFiles = signal<File[]>([]);
  readonly previewUrls = signal<string[]>([]);
  readonly isLoading = signal(false);
  readonly isUploading = signal(false);
  readonly hasError = signal(false);
  readonly pageSize = 16;
  pageIndex = 1;
  totalCount = 0;
  altText = '';

  ngOnInit(): void {
    this.loadImages();
  }

  ngOnDestroy(): void {
    this.clearPreviewUrls();
  }

  get totalPages(): number {
    return Math.ceil(this.totalCount / this.pageSize);
  }

  loadImages(): void {
    this.isLoading.set(true);
    this.hasError.set(false);
    this.galleryService.getAdminImages(this.pageIndex, this.pageSize).subscribe({
      next: response => {
        this.images.set(response.data);
        this.totalCount = response.count;
        this.isLoading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        console.error('Could not load gallery images for administration.', error);
        this.hasError.set(true);
        this.isLoading.set(false);
        this.toaster.error('Could not load gallery images.');
      }
    });
  }

  changePage(page: number): void {
    if (page < 1 || page > this.totalPages || page === this.pageIndex) return;
    this.pageIndex = page;
    this.loadImages();
  }

  onFilesSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = Array.from(input.files ?? []);
    const maxFileSize = 15 * 1024 * 1024;
    const maxRequestSize = 95 * 1024 * 1024;
    const invalidFile = files.find(file =>
      !file.type.startsWith('image/') || file.size <= 0 || file.size > maxFileSize
    );

    if (invalidFile || files.reduce((total, file) => total + file.size, 0) > maxRequestSize) {
      this.toaster.error(
        invalidFile
          ? 'Choose image files no larger than 15 MB each.'
          : 'The total upload size must not exceed 95 MB.'
      );
      this.resetSelection();
      return;
    }

    this.releasePreviews();
    this.selectedFiles.set(files);
    this.previewUrls.set(files.map(file => URL.createObjectURL(file)));
  }

  upload(): void {
    const files = this.selectedFiles();
    if (files.length === 0 || this.isUploading()) return;

    this.isUploading.set(true);
    const request: Observable<unknown> = files.length === 1
      ? this.galleryService.uploadSingle(files[0], this.altText.trim())
      : this.galleryService.uploadBulk(files);

    request.subscribe({
      next: () => {
        this.toaster.success(
          files.length === 1
            ? 'Gallery image uploaded successfully.'
            : `${files.length} gallery images uploaded successfully.`
        );
        this.isUploading.set(false);
        this.resetSelection();
        this.pageIndex = 1;
        this.loadImages();
      },
      error: (error: HttpErrorResponse) => {
        console.error('Could not upload gallery images.', error);
        this.toaster.error(error.error?.message ?? 'Could not upload gallery images.');
        this.isUploading.set(false);
      }
    });
  }

  deleteImage(image: IGalleryImage): void {
    void Swal.fire({
      title: 'Delete this image?',
      text: 'This image will be permanently removed from the gallery.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#c34b3f',
      cancelButtonColor: '#647a84',
      confirmButtonText: 'Delete image',
      cancelButtonText: 'Cancel'
    }).then(result => {
      if (!result.isConfirmed) return;

      this.galleryService.deleteImage(image.id).subscribe({
        next: () => {
          this.toaster.success('Gallery image deleted.');
          if (this.images().length === 1 && this.pageIndex > 1) this.pageIndex--;
          this.loadImages();
        },
        error: (error: HttpErrorResponse) => {
          console.error(`Could not delete gallery image ${image.id}.`, error);
          this.toaster.error(error.error?.message ?? 'Could not delete this image.');
        }
      });
    });
  }

  resetSelection(): void {
    this.selectedFiles.set([]);
    this.altText = '';
    this.releasePreviews();
    if (this.fileInput) this.fileInput.nativeElement.value = '';
  }

  private releasePreviews(): void {
    this.clearPreviewUrls();
    this.previewUrls.set([]);
  }

  private clearPreviewUrls(): void {
    this.previewUrls().forEach(url => URL.revokeObjectURL(url));
  }
}
