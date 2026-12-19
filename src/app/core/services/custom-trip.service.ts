import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environments/environments';
import { ICustomTrip, ICustomTripPage } from '../interfaces/icustom-trip';

export interface CustomTripRequest {
  ArrivalDate: string;
  DepartureDate: string;
  TourDuration: string;
  AccommodationType: string;
  Adults12Plus: number;
  Children6Plus: number;
  Children2Plus: number;
  Infants: number;
  FullName: string;
  EmailAddress: string;
  PhoneNumber: string;
  Subject: string;
  Message: string;
}

@Injectable({
  providedIn: 'root'
})
export class CustomTripService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = `${environment.BaseUrl}/api/CustomTrip`;

  create(request: CustomTripRequest): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(this.endpoint, request);
  }

  getAll(pageIndex: number, pageSize: number, search = ''): Observable<ICustomTripPage> {
    return this.http.get<ICustomTripPage>(this.endpoint, {
      params: {
        pageIndex,
        pageSize,
        search
      }
    });
  }

  getById(id: number): Observable<ICustomTrip> {
    return this.http.get<ICustomTrip>(`${this.endpoint}/${id}`);
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.endpoint}/${id}`);
  }
}
