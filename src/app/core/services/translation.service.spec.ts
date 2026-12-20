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

  it('translates review and category-tour headings into Dutch and Polish', () => {
    const cases: Array<{
      lang: Lang;
      review: string;
      discoverJourney: string;
      exploreTours: string;
      sectionDescription: string;
    }> = [
      {
        lang: 'nl',
        review: 'Lees wat onze reizigers zeggen — en deel je eigen ervaring met ons!',
        discoverJourney: 'Ontdek je volgende reis',
        exploreTours: 'Ontdek onvergetelijke excursies',
        sectionDescription: 'Zorgvuldig geselecteerde ervaringen, adembenemende bestemmingen en met zorg samengestelde tours die van je reizen levenslange herinneringen maken.'
      },
      {
        lang: 'pl',
        review: 'Przeczytaj, co mówią nasi podróżnicy — i podziel się z nami własnymi wrażeniami!',
        discoverJourney: 'Odkryj swoją kolejną podróż',
        exploreTours: 'Odkryj niezapomniane wycieczki',
        sectionDescription: 'Starannie wybrane atrakcje, zapierające dech w piersiach miejsca i dopracowane wycieczki, które zamienią Twoje podróże we wspomnienia na całe życie.'
      }
    ];

    for (const testCase of cases) {
      service.setLang(testCase.lang);
      expect(service.t('Review')).toBe(testCase.review);
      expect(service.t('SECTION.DISCOVER_JOURNEY')).toBe(testCase.discoverJourney);
      expect(service.t('SECTION.EXPLORE_TOURS')).toBe(testCase.exploreTours);
      expect(service.t('SECTION.DESC')).toBe(testCase.sectionDescription);
    }
  });

  it('translates all fishing hero slides in English, German, Dutch, and Polish', () => {
    const cases: Array<{ lang: Lang; slides: Array<[string, string]> }> = [
      {
        lang: 'en',
        slides: [
          ['Trophy Catch Hurghada', 'Red Sea fishing trips with a local crew that knows these waters.'],
          ['Fish the Red Sea with Trophy Catch', 'Start in Hurghada for a fishing trip planned around your group.'],
          ['Fishing with Local Experts', 'Our experienced captains and reliable equipment make every trip special.'],
          ['Your Day on the Red Sea', 'Choose a fishing trip that fits your group and your plans.'],
          ['Make Memories with Trophy Catch', 'From the first cast to the ride back, enjoy a day built around fishing.']
        ]
      },
      {
        lang: 'de',
        slides: [
          ['Trophy Catch Hurghada', 'Angelausflüge am Roten Meer mit einer lokalen Crew, die diese Gewässer kennt.'],
          ['Angeln Sie mit Trophy Catch am Roten Meer', 'Starten Sie in Hurghada zu einem Angelausflug, der zu Ihrer Gruppe passt.'],
          ['Angeln mit lokalen Profis', 'Unsere erfahrenen Kapitäne und zuverlässige Ausrüstung machen jeden Ausflug besonders.'],
          ['Ihr Tag am Roten Meer', 'Wählen Sie einen Angelausflug, der zu Ihrer Gruppe und Ihren Plänen passt.'],
          ['Erleben Sie Trophy Catch', 'Vom ersten Wurf bis zur Rückfahrt – genießen Sie einen Tag ganz im Zeichen des Angelns.']
        ]
      },
      {
        lang: 'nl',
        slides: [
          ['Trophy Catch Hurghada', 'Vistrips op de Rode Zee met een lokale bemanning die deze wateren kent.'],
          ['Vissen op de Rode Zee met Trophy Catch', 'Vertrek vanuit Hurghada voor een vistrip die past bij jouw gezelschap.'],
          ['Vissen met lokale experts', 'Onze ervaren kapiteins en betrouwbare uitrusting maken elke trip bijzonder.'],
          ['Jouw dag op de Rode Zee', 'Kies een vistrip die past bij jouw gezelschap en plannen.'],
          ['Beleef Trophy Catch', 'Van de eerste worp tot de terugvaart: geniet van een dag helemaal in het teken van vissen.']
        ]
      },
      {
        lang: 'pl',
        slides: [
          ['Trophy Catch Hurghada', 'Wyprawy wędkarskie nad Morzem Czerwonym z lokalną załogą, która zna te wody.'],
          ['Wędkuj z Trophy Catch nad Morzem Czerwonym', 'Wyrusz z Hurghady na wyprawę dopasowaną do Twojej grupy.'],
          ['Wędkarstwo z lokalnymi ekspertami', 'Nasi doświadczeni kapitanowie i niezawodny sprzęt sprawiają, że każda wyprawa jest wyjątkowa.'],
          ['Twój dzień nad Morzem Czerwonym', 'Wybierz wyprawę dopasowaną do Twojej grupy i planów.'],
          ['Przeżyj przygodę z Trophy Catch', 'Od pierwszego rzutu po powrót do portu — dzień pełen wędkarskich emocji.']
        ]
      }
    ];

    for (const testCase of cases) {
      service.setLang(testCase.lang);
      testCase.slides.forEach(([title, subtitle], index) => {
        const slide = `HERO.SLIDE_${index + 1}`;
        expect(service.t(`${slide}.TITLE`)).toBe(title);
        expect(service.t(`${slide}.SUBTITLE`)).toBe(subtitle);
      });
    }
  });

  it('translates the fishing sections on the home page into Polish', () => {
    service.setLang('pl');

    const translations: Record<string, string> = {
      WhyChooseUsTitle: 'Stworzone z myślą o Morzu Czerwonym',
      WhyChooseUsSubtitle: 'Od pierwszego zarzucenia wędki po powrót do brzegu poznaj wyprawy dopasowane do łowiska, połowu i Twojej załogi.',
      Service1Title: 'Wyprawy wędkarskie dopasowane do Ciebie',
      Service1Description: 'Wybierz wyprawę odpowiednią dla Twojej grupy i dnia, jaki chcesz spędzić na morzu.',
      Service1Link: 'Poznaj nasze wyprawy wędkarskie',
      Service2Title: 'Na wodach Morza Czerwonego',
      Service2Description: 'Wyrusz z Hurghady, podziwiaj otwarte morze i ciesz się dniem pełnym wędkowania.',
      Service2Link: 'Zobacz wyprawy morskie',
      Service3Title: 'Załoga, która zna te wody',
      Service3Description: 'Lokalny zespół znający Hurghadę i Morze Czerwone pomoże Ci wybrać odpowiednią wyprawę.',
      Service3Link: 'Dowiedz się więcej',
      'EXPERIENCE.BADGE': 'Wędkarska przygoda z Trophy Catch',
      'EXPERIENCE.TITLE_LINE_1': 'Twój kolejny połów',
      'EXPERIENCE.TITLE_LINE_2': 'zaczyna się nad Morzem Czerwonym',
      'EXPERIENCE.DESCRIPTION': 'Wejdź na pokład i odkryj wędkarstwo na Morzu Czerwonym. Nasza lokalna załoga pomoże Ci wybrać wyprawę dopasowaną do Twojej grupy i wymarzonego dnia na wodzie.',
      'EXPERIENCE.FEATURES.SERVICE': 'Wyprawy wędkarskie dla Twojej ekipy',
      'EXPERIENCE.FEATURES.DESTINATIONS': 'Wody Hurghady i Morza Czerwonego',
      'EXPERIENCE.FEATURES.SATISFACTION': 'Lokalne wsparcie przed wypłynięciem',
      'EXPERIENCE.FEATURES.TRUSTED': 'Dzień na morzu wart zapamiętania',
      'EXPERIENCE.BUTTON': 'Zaplanuj wyprawę wędkarską'
    };

    for (const [key, translation] of Object.entries(translations)) {
      expect(service.t(key)).toBe(translation);
    }
  });

  it('normalizes the legacy Dutch language code', () => {
    expect(normalizeLang('hl')).toBe('nl');
    service.setLang(normalizeLang('hl'));
    expect(service.t('DESTINATIONS.TITLE')).toBe('Populairste tours in Hurghada');
    expect(service.t('HERO.SLIDE_1.TITLE')).toBe('Trophy Catch Hurghada');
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
