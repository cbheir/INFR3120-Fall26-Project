import { Component, afterNextRender, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

interface Event {
  _id: string;
  name: string;
  date: string;
  location: string;
  description: string;
}

@Component({
  imports: [RouterLink],
  selector: 'app-event-details',
  styleUrl: './event-details.css',
  templateUrl: './event-details.html',
})
export class EventDetails {
  event = signal<Event | null>(null);
  loggedIn = signal(false);
  error = signal('');
  id = '';

  api = 'https://curate-backend-div3.onrender.com/api';

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router
  ) {
    afterNextRender(() => {
      this.id = this.route.snapshot.paramMap.get('id') || '';

      this.http.get<Event>(
        `${this.api}/events/${this.id}`
      ).subscribe({
        next: (data) => this.event.set(data),
        error: () => this.error.set('Unable to load event')
      });

      this.http.get<{ loggedIn: boolean }>(
        `${this.api}/auth/status`,
        { withCredentials: true }
      ).subscribe({
        next: (data) => this.loggedIn.set(data.loggedIn),
        error: () => this.loggedIn.set(false)
      });
    });
  }

  deleteEvent() {
    if (!confirm('Are you sure you want to delete this event?')) {
      return;
    }

    this.http.delete(
      `${this.api}/events/${this.id}`,
      { withCredentials: true }
    ).subscribe({
      next: () => this.router.navigate(['/events']),
      error: (err) => {
        this.error.set(err.error?.message || 'Unable to delete event');
      }
    });
  }
}