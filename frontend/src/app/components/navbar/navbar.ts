import {Component, inject, signal} from '@angular/core';
import {RouterLink, Router} from "@angular/router";

@Component({
  selector: 'app-navbar',
    imports: [
        RouterLink
    ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private router = inject(Router);
  searchTerm = signal('');

  onSearch(event: Event){
    event.preventDefault();
    const query = this.searchTerm().trim();

    if (!query) return;

    this.router.navigate(['/search-results'], {
      queryParams: { name: query }
    });
  }
}
