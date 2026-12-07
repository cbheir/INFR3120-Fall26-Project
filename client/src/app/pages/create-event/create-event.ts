import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-create-event',
  styleUrl: './create-event.css',
  templateUrl: './create-event.html',
})
export class CreateEvent {
  name = '';
  date = '';
  location = '';
  description = '';
  error = signal('');

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  createEvent() {
    this.error.set('');

    this.http.post(
      'https://curate-backend-div3.onrender.com/api/events',
      {
        name: this.name,
        date: this.date,
        location: this.location,
        description: this.description
      },
      { withCredentials: true }
    ).subscribe({
      next: () => {
        this.router.navigate(['/events']);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Unable to create event');
      }
    });
  }
}