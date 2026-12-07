import { Component, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  email = '';
  password = '';
  error = signal('');

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  login() {
    this.error.set('');

    this.http.post(
      'https://curate-backend-div3.onrender.com/api/auth/login',
      {
        email: this.email,
        password: this.password
      },
      { withCredentials: true }
    ).subscribe({
      next: () => {
        this.router.navigate(['/events']);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Login failed');
      }
    });
  }
}