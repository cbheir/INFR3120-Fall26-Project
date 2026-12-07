import { Component, afterNextRender, signal } from '@angular/core';
import { RouterLink, Router, NavigationEnd } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  imports: [RouterLink],
  selector: 'app-main-nav',
  styleUrl: './main-nav.css',
  templateUrl: './main-nav.html',
})
export class MainNav {
  loggedIn = signal(false);
  error = signal('');

  api = 'https://curate-backend-div3.onrender.com/api/auth';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    afterNextRender(() => {
      this.checkLogin();

      // Check authentication whenever the user changes pages.
      this.router.events.subscribe(event => {
        if (event instanceof NavigationEnd) {
          this.checkLogin();
        }
      });
    });
  }

  checkLogin() {
    this.http.get<{ loggedIn: boolean }>(
      `${this.api}/status`,
      { withCredentials: true }
    ).subscribe({
      next: (data) => this.loggedIn.set(data.loggedIn),
      error: () => this.loggedIn.set(false)
    });
  }

  logout() {
    this.error.set('');

    this.http.post(
      `${this.api}/logout`,
      {},
      { withCredentials: true }
    ).subscribe({
      next: () => {
        this.loggedIn.set(false);
        this.router.navigate(['/']);
      },
      error: () => {
        this.error.set('Unable to log out');
      }
    });
  }
}