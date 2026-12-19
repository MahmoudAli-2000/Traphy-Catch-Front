import { TestBed } from '@angular/core/testing';

import { TranslationService } from './translation.service';
import { normalizeLang } from './language.service';
import type { Lang } from './language.service';

describe('TranslationService', () => {
  let service: TranslationService;

  beforeEach(() => {
    localStorage.removeItem('lang');
    TestBed.configureTestingModule({});
    service = TestBed.inject(TranslationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('translates navigation and popular-tour headings in English, German, Dutch, and Polish', () => {
    const cases: Array<{
      lang: Lang;
      home: string;
      seaTrips: string;
      reviewTitle: string;
      destinationsTitle: string;
      destinationsSubtitle: string;
    }> = [
      {
        lang: 'en',
        home: 'Home',
        seaTrips: 'Fishing Trip',
        reviewTitle: 'A fishing day, in their words',
        destinationsTitle: 'Hurghada Most Popular Tours',
        destinationsSubtitle: 'Discover the most beautiful places you can visit with TourSite'
      },
      {
        lang: 'de',
        home: 'Startseite',
        seaTrips: 'Angelausflug',
        reviewTitle: 'Ein Angeltag – in ihren Worten',
        destinationsTitle: 'Die beliebtesten Touren in Hurghada',
        destinationsSubtitle: 'Entdecken Sie die schönsten Orte, die Sie mit TourSite besuchen können'
      },
      {
        lang: 'nl',
        home: 'Startpagina',
        seaTrips: 'Vistrip',
        reviewTitle: 'Een visdag, in hun eigen woorden',
        destinationsTitle: 'Populairste tours in Hurghada',
        destinationsSubtitle: 'Ontdek de mooiste plekken die je met TourSite kunt bezoeken'
      },
      {
        lang: 'pl',
        home: 'Strona główna',
        seaTrips: 'Wyprawa wędkarska',
        reviewTitle: 'Dzień na rybach — ich własnymi słowami',
        destinationsTitle: 'Najpopularniejsze wycieczki w Hurghadzie',
        destinationsSubtitle: 'Odkryj najpiękniejsze miejsca, które możesz odwiedzić z TourSite'
      }
    ];

    for (const testCase of cases) {
      service.setLang(testCase.lang);
      expect(service.t('NAV.HOME')).toBe(testCase.home);
      expect(service.t('CATEGORIES.SEA_TRIPS')).toBe(testCase.seaTrips);
      expect(service.t('HOME_REVIEWS.TITLE')).toBe(testCase.reviewTitle);
      expect(service.t('DESTINATIONS.TITLE')).toBe(testCase.destinationsTitle);
      expect(service.t('DESTINATIONS.SUBTITLE')).toBe(testCase.destinationsSubtitle);
    }
  });

  it('normalizes the legacy Dutch language code', () => {
    expect(normalizeLang('hl')).toBe('nl');
    service.setLang(normalizeLang('hl'));
    expect(service.t('DESTINATIONS.TITLE')).toBe('Populairste tours in Hurghada');
  });

  it('translates footer content in English, German, Dutch, and Polish', () => {
    const cases: Array<{ lang: Lang; aboutTitle: string; contact: string; rights: string }> = [
      { lang: 'en', aboutTitle: 'Fishing trips on the Red Sea', contact: 'Contact', rights: 'All rights reserved.' },
      { lang: 'de', aboutTitle: 'Angelausflüge am Roten Meer', contact: 'Kontakt', rights: 'Alle Rechte vorbehalten.' },
      { lang: 'nl', aboutTitle: 'Vistrips op de Rode Zee', contact: 'Contact', rights: 'Alle rechten voorbehouden.' },
      { lang: 'pl', aboutTitle: 'Wyprawy wędkarskie nad Morzem Czerwonym', contact: 'Kontakt', rights: 'Wszelkie prawa zastrzeżone.' }
    ];

    for (const testCase of cases) {
      service.setLang(testCase.lang);
      expect(service.t('FOOTER.ABOUT_TITLE')).toBe(testCase.aboutTitle);
      expect(service.t('FOOTER.CONTACT')).toBe(testCase.contact);
      expect(service.t('FOOTER.RIGHTS')).toBe(testCase.rights);
    }
  });
});
