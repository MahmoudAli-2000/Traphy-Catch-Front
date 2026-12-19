import { Component } from '@angular/core';
import { AdminNavComponent } from "../../adminCompoents/admin-nav/admin-nav.component";
import { RouterOutlet } from "@angular/router";
import { AdminFooterComponent } from "../../adminCompoents/admin-footer/admin-footer.component";
import { Router } from "@angular/router";

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [AdminNavComponent, RouterOutlet, AdminFooterComponent],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.css'
})
export class AdminLayoutComponent {
  constructor(private readonly router: Router) {}

  get showAdminChrome(): boolean {
    return !this.router.url.startsWith('/admin/login');
  }
}
