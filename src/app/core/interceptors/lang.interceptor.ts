import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpInterceptorFn } from '@angular/common/http';
import { LanguageService } from '../services/language.service';
import { environment } from '../environments/environments';

export const langInterceptor: HttpInterceptorFn = (req, next) => {
  const langService = inject(LanguageService);
  const isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  const lang = langService.currentLang() || 'en'; // استدعاء signal للحصول على القيمة
  const apiRequest = environment.useSameOriginApi && isBrowser && req.url.startsWith(environment.BaseUrl)
    ? req.clone({ url: req.url.slice(environment.BaseUrl.length) })
    : req;

  if (apiRequest.url.includes('/check-auth') || apiRequest.url.includes('/login')) {
    return next(apiRequest); // 👈 مهم
  }
  // لو الـ request بالفعل يحتوي على باراميتر lang، خليها زي ما هي
  if (apiRequest.params.has('lang')) {
    return next(apiRequest);
  }
 
  // إضافة باراميتر lang
  const modifiedReq = apiRequest.clone({
    params: apiRequest.params.set('lang', lang)
  });

  return next(modifiedReq);
};
