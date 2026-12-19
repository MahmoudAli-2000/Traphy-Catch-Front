import { CommonModule, DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import Swal from 'sweetalert2';
import { ToastrService } from 'ngx-toastr';
import { ICustomTrip } from '../../core/interfaces/icustom-trip';
import { CustomTripService } from '../../core/services/custom-trip.service';
import { TranslationService } from '../../core/services/translation.service';
import { TranslatedPipe } from '../../core/pipes/translate.pipe';

@Component({
  selector: 'app-custom-trips-ad',
  standalone: true,
  imports: [CommonModule, DatePipe, FormsModule, TranslatedPipe],
  templateUrl: './custom-trips-ad.component.html',
  styleUrl: './custom-trips-ad.component.css'
})
export class CustomTripsAdComponent {
  private readonly customTripService = inject(CustomTripService);
  private readonly toaster = inject(ToastrService);
  private readonly translations = inject(TranslationService);

  readonly trips = signal<ICustomTrip[]>([]);
  readonly selectedTrip = signal<ICustomTrip | null>(null);
  readonly isLoading = signal(false);
  readonly isDetailsLoading = signal(false);
  readonly language = this.translations.lang;
  searchTerm = '';
  pageIndex = 1;
  readonly pageSize = 10;
  totalCount = 0;

  ngOnInit(): void {
    this.loadTrips();
  }

  loadTrips(): void {
    this.isLoading.set(true);
    this.customTripService.getAll(this.pageIndex, this.pageSize, this.searchTerm.trim()).subscribe({
      next: response => {
        this.trips.set(response.data);
        this.totalCount = response.count;
        this.isLoading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        console.error('Could not load custom trip requests.', error);
        this.toaster.error(
          this.translations.t('CUSTOM_TRIP_ADMIN.LOAD_ERROR'),
          this.translations.t('CUSTOM_TRIP_ADMIN.ERROR_TITLE')
        );
        this.isLoading.set(false);
      }
    });
  }

  search(): void {
    this.pageIndex = 1;
    this.loadTrips();
  }

  changePage(page: number): void {
    if (page < 1 || page > this.totalPages.length || page === this.pageIndex) {
      return;
    }
    this.pageIndex = page;
    this.loadTrips();
  }

  get totalPages(): number[] {
    return Array.from({ length: Math.ceil(this.totalCount / this.pageSize) }, (_, index) => index + 1);
  }

  openPanel(trip: ICustomTrip): void {
    this.selectedTrip.set(trip);
    this.isDetailsLoading.set(true);
    this.customTripService.getById(trip.id).subscribe({
      next: details => {
        if (this.selectedTrip()?.id === trip.id) {
          this.selectedTrip.set(details);
        }
        this.isDetailsLoading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        console.error(`Could not load custom trip request ${trip.id}.`, error);
        this.toaster.error(
          this.translations.t('CUSTOM_TRIP_ADMIN.DETAIL_ERROR'),
          this.translations.t('CUSTOM_TRIP_ADMIN.ERROR_TITLE')
        );
        this.isDetailsLoading.set(false);
      }
    });
  }

  closePanel(): void {
    this.selectedTrip.set(null);
  }

  removeTrip(trip: ICustomTrip): void {
    void Swal.fire({
      title: this.translations.t('CUSTOM_TRIP_ADMIN.DELETE_CONFIRM_TITLE'),
      text: this.translations.t('CUSTOM_TRIP_ADMIN.DELETE_CONFIRM_TEXT'),
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#c34b3f',
      cancelButtonColor: '#647a84',
      confirmButtonText: this.translations.t('CUSTOM_TRIP_ADMIN.DELETE_CONFIRM_ACTION'),
      cancelButtonText: this.translations.t('CUSTOM_TRIP_ADMIN.CANCEL')
    }).then(result => {
      if (!result.isConfirmed) {
        return;
      }

      this.customTripService.delete(trip.id).subscribe({
        next: () => {
          this.toaster.success(
            this.translations.t('CUSTOM_TRIP_ADMIN.DELETE_SUCCESS'),
            this.translations.t('CUSTOM_TRIP_ADMIN.SUCCESS_TITLE')
          );
          this.selectedTrip.set(null);
          if (this.trips().length === 1 && this.pageIndex > 1) {
            this.pageIndex--;
          }
          this.loadTrips();
        },
        error: (error: HttpErrorResponse) => {
          console.error(`Could not delete custom trip request ${trip.id}.`, error);
          this.toaster.error(
            this.translations.t('CUSTOM_TRIP_ADMIN.DELETE_ERROR'),
            this.translations.t('CUSTOM_TRIP_ADMIN.ERROR_TITLE')
          );
        }
      });
    });
  }
}
