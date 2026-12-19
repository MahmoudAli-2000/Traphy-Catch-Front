import { FormControl, FormGroup } from '@angular/forms';
import { departureAfterArrivalValidator } from './custom-trip.component';

describe('departureAfterArrivalValidator', () => {
  it('rejects a departure date that is the same day or earlier than arrival', () => {
    const form = new FormGroup({
      ArrivalDate: new FormControl('2026-07-12'),
      DepartureDate: new FormControl('2026-07-12')
    }, { validators: departureAfterArrivalValidator });

    expect(form.hasError('departureBeforeArrival')).toBeTrue();
  });

  it('accepts a departure date after arrival', () => {
    const form = new FormGroup({
      ArrivalDate: new FormControl('2026-07-12'),
      DepartureDate: new FormControl('2026-07-15')
    }, { validators: departureAfterArrivalValidator });

    expect(form.valid).toBeTrue();
  });
});
