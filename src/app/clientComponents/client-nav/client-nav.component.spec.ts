import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientNavComponent } from './client-nav.component';

describe('ClientNavComponent', () => {
  let component: ClientNavComponent;
  let fixture: ComponentFixture<ClientNavComponent>;

  beforeEach(async () => {
    localStorage.removeItem('lang');
    await TestBed.configureTestingModule({
      imports: [ClientNavComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ClientNavComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('changes language from the offcanvas without closing it', () => {
    component.toggleOffcanvas();
    fixture.detectChanges();

    const polishButton = fixture.nativeElement.querySelector(
      '.offcanvas-language [aria-label="Switch to Polish"]'
    ) as HTMLButtonElement;
    polishButton.click();
    fixture.detectChanges();

    expect(component.isOffcanvasOpen).toBeTrue();
    expect(
      fixture.nativeElement.querySelector('.offcanvas-links > li:nth-child(2) a').textContent.trim()
    ).toBe('Wyprawa wędkarska');
    expect(localStorage.getItem('lang')).toBe('pl');

    component.closeOffcanvas();
    component.toggleOffcanvas();
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector('.offcanvas-links > li:nth-child(2) a').textContent.trim()
    ).toBe('Wyprawa wędkarska');
  });
});
