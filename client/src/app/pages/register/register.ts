import { Component, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  name = '';
  email = '';
  password = '';
  error = signal('');

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  register() {
    this.error.set('');

    this.http.post(
      'https://curate-backend-div3.onrender.com/api/auth/register',
      {
        name: this.name,
        email: this.email,
        password: this.password
      },
      { withCredentials: true }
    ).subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Registration failed');
      }
    });
  }
}