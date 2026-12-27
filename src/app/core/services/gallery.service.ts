import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environments/environments';
import { IGalleryImage, IGalleryPage } from '../interfaces/igallery-image';

@Injectable({ providedIn: 'root' })
export class GalleryService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = `${environment.BaseUrl}/api/Gallery`;

  getImages(pageIndex: number, pageSize: number, lang = 'en'): Observable<IGalleryPage> {
    const params = new HttpParams()
      .set('pageIndex', pageIndex)
      .set('pageSize', pageSize)
      .set('lang', lang);

    return this.http.get<IGalleryPage>(this.endpoint, { params });
  }

  getAdminImages(pageIndex: number, pageSize: number): Observable<IGalleryPage> {
    const params = new HttpParams()
      .set('pageIndex', pageIndex)
      .set('pageSize', pageSize);

    return this.http.get<IGalleryPage>(`${this.endpoint}/admin`, {
      params,
      withCredentials: true
    });
  }

  uploadSingle(file: File, altText: string): Observable<IGalleryImage> {
    const formData = new FormData();
    formData.append('ImageFile', file);
    formData.append('AltText', altText);
    formData.append('IsActive', 'true');
    return this.http.post<IGalleryImage>(this.endpoint, formData, { withCredentials: true });
  }

  uploadBulk(files: File[]): Observable<{ message: string; data: IGalleryImage[] }> {
    const formData = new FormData();
    files.forEach(file => formData.append('Files', file));
    formData.append('IsActive', 'true');
    return this.http.post<{ message: string; data: IGalleryImage[] }>(
      `${this.endpoint}/bulk`,
      formData,
      { withCredentials: true }
    );
  }

  deleteImage(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.endpoint}/${id}`, { withCredentials: true });
  }
}
