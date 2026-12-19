import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { CustomTripRequest, CustomTripService } from '../../core/services/custom-trip.service';
import { TranslationService } from '../../core/services/translation.service';
import { TranslatedPipe } from '../../core/pipes/translate.pipe';

export function departureAfterArrivalValidator(control: AbstractControl): ValidationErrors | null {
  const arrival = control.get('ArrivalDate')?.value as string | undefined;
  const departure = control.get('DepartureDate')?.value as string | undefined;

  if (!arrival || !departure) {
    return null;
  }

  return departure > arrival ? null : { departureBeforeArrival: true };
}

function integerValidator(control: AbstractControl): ValidationErrors | null {
  return control.value == null || Number.isInteger(Number(control.value)) ? null : { integer: true };
}

@Component({
  selector: 'app-custom-trip',
  standalone: true,
  imports: [ReactiveFormsModule, TranslatedPipe],
  templateUrl: './custom-trip.component.html',
  styleUrl: './custom-trip.component.css'
})
export class CustomTripComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly customTripService = inject(CustomTripService);
  private readonly toaster = inject(ToastrService);
  private readonly translations = inject(TranslationService);

  readonly language = this.translations.lang;
  readonly today = this.getLocalDate();
  isSubmitting = false;

  readonly tripForm = this.formBuilder.nonNullable.group({
    ArrivalDate: ['', Validators.required],
    DepartureDate: ['', Validators.required],
    TourDuration: ['', [Validators.required, Validators.maxLength(100)]],
    AccommodationType: ['', [Validators.required, Validators.maxLength(100)]],
    Adults12Plus: [0, [Validators.required, Validators.min(0), integerValidator]],
    Children6Plus: [0, [Validators.required, Validators.min(0), integerValidator]],
    Children2Plus: [0, [Validators.required, Validators.min(0), integerValidator]],
    Infants: [0, [Validators.required, Validators.min(0), integerValidator]],
    FullName: ['', [Validators.required, Validators.maxLength(150)]],
    EmailAddress: ['', [Validators.required, Validators.email, Validators.maxLength(200)]],
    PhoneNumber: ['', [Validators.required, Validators.maxLength(30), Validators.pattern(/^(?=.*\d)\+?[0-9\s().-]{7,30}$/)]],
    Subject: ['', [Validators.required, Validators.maxLength(200)]],
    Message: ['', Validators.required]
  }, { validators: departureAfterArrivalValidator });

  private getLocalDate(): string {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${now.getFullYear()}-${month}-${day}`;
  }

  submitRequest(): void {
    if (this.tripForm.invalid || this.isSubmitting) {
      this.tripForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    const request: CustomTripRequest = this.tripForm.getRawValue();

    this.customTripService.create(request).subscribe({
      next: () => {
        this.toaster.success(
          this.translations.t('CUSTOM_TRIP.SUCCESS'),
          this.translations.t('CUSTOM_TRIP.SUCCESS_TITLE')
        );
        this.tripForm.reset({
          ArrivalDate: '',
          DepartureDate: '',
          TourDuration: '',
          AccommodationType: '',
          Adults12Plus: 0,
          Children6Plus: 0,
          Children2Plus: 0,
          Infants: 0,
          FullName: '',
          EmailAddress: '',
          PhoneNumber: '',
          Subject: '',
          Message: ''
        });
        this.isSubmitting = false;
      },
      error: (error: HttpErrorResponse) => {
        console.error('Could not send custom trip request.', error);
        this.toaster.error(
          this.translations.t('CUSTOM_TRIP.ERROR'),
          this.translations.t('CUSTOM_TRIP.ERROR_TITLE')
        );
        this.isSubmitting = false;
      }
    });
  }
}
