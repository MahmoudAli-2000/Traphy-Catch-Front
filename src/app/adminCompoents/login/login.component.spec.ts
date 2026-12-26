import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginComponent } from './login.component';
import { AuthService } from '../../core/services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { of } from 'rxjs';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let authService: jasmine.SpyObj<AuthService>;
  let router: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    authService = jasmine.createSpyObj<AuthService>('AuthService', ['Login']);
    authService.Login.and.returnValue(of({}));
    router = jasmine.createSpyObj<Router>('Router', ['navigateByUrl']);
    const toastr = jasmine.createSpyObj<ToastrService>('ToastrService', ['success', 'error']);

    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        { provide: AuthService, useValue: authService },
        { provide: Router, useValue: router },
        { provide: ActivatedRoute, useValue: { snapshot: { queryParams: {} } } },
        { provide: ToastrService, useValue: toastr }
      ]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('navigates after a successful login without relying on browser storage', () => {
    spyOn(localStorage, 'setItem').and.throwError('Storage is unavailable');
    component.loginForm.setValue({ email: 'admin@example.com', password: 'password' });

    component.onSubmit();

    expect(authService.Login).toHaveBeenCalledWith({ email: 'admin@example.com', password: 'password' });
    expect(router.navigateByUrl).toHaveBeenCalledWith('/admin/tours');
    expect(localStorage.setItem).not.toHaveBeenCalled();
  });
});
