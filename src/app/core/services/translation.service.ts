import { Injectable, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

import { EN } from '../../../assets/i18n/en';
import { DE } from '../../../assets/i18n/de';
import { NL } from '../../../assets/i18n/nl';
import { AR } from '../../../assets/i18n/ar';
import { FR } from '../../../assets/i18n/fr';
import { PL } from '../../../assets/i18n/pl';
import { normalizeLang } from './language.service';
import type { Lang } from './language.service';

@Injectable({ providedIn: 'root' })
export class TranslationService {

  private storageKey = 'lang';
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  lang = signal<Lang>(this.getInitialLang());

  private translations = {
    en: EN,
    de: DE,
    nl: NL,
    ar: AR,
    fr: FR,
    pl: PL
  };

  private getInitialLang(): Lang {
    if (this.isBrowser) {
      const savedLang = localStorage.getItem(this.storageKey);
      const normalizedLang = normalizeLang(savedLang);
      if (savedLang && savedLang !== normalizedLang) {
        localStorage.setItem(this.storageKey, normalizedLang);
      }
      return normalizedLang;
    }
    return 'en';
  }

  t(key: string): string {
    const selectedTranslation = key.split('.').reduce(
      (obj: any, k) => obj?.[k],
      this.translations[this.lang()]
    );

    if (typeof selectedTranslation === 'string') {
      return selectedTranslation;
    }

    return key.split('.').reduce(
      (obj: any, k) => obj?.[k],
      EN
    ) ?? key;
  }

  setLang(lang: Lang) {
    if (this.isBrowser) {
      localStorage.setItem(this.storageKey, lang);
    }
    this.lang.set(lang);
  }
}
