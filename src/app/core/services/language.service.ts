import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { signal, Signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Lang = 'en' | 'ar' | 'de' | 'nl' | 'pl' | 'fr';

export function normalizeLang(lang: string | null): Lang {
  if (lang === 'hl') return 'nl';

  switch (lang) {
    case 'en':
    case 'ar':
    case 'de':
    case 'nl':
    case 'pl':
    case 'fr':
      return lang;
    default:
      return 'en';
  }
}

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private platformId = inject(PLATFORM_ID);

  public lang = signal<Lang>('en');

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const savedLang = localStorage.getItem('lang');
      if (savedLang) {
        const normalizedLang = normalizeLang(savedLang);
        this.lang.set(normalizedLang);
        if (savedLang !== normalizedLang) {
          localStorage.setItem('lang', normalizedLang);
        }
      }
    }
  }

  setLanguage(lang: Lang) {
    this.lang.set(lang);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('lang', lang);
    }
  }

  get currentLang(): Signal<Lang> {
    return this.lang;
  }

  get currentLangValue(): Lang {
    return this.lang();
  }
}
