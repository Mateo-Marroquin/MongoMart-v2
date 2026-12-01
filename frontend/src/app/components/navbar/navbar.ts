import { Component, inject, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private router = inject(Router);
  authService = inject(AuthService);

  searchTerm = signal('');

  onSearch(event: Event) {
    event.preventDefault();
    const query = this.searchTerm().trim();

    if (!query) return;

    this.router.navigate(['/search-results'], {
      queryParams: { name: query }
    });
  }

  logout() {
    this.authService.logout();
  }
}
