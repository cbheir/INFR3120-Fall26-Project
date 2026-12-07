import { Component, afterNextRender, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';

interface Event {
  name: string;
  date: string;
  location: string;
  description: string;
}

@Component({
  imports: [FormsModule],
  selector: 'app-edit-event',
  styleUrl: './edit-event.css',
  templateUrl: './edit-event.html',
})
export class EditEvent {
  event = signal<Event | null>(null);
  error = signal('');
  id = '';

  api = 'https://curate-backend-div3.onrender.com/api/events';

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router
  ) {
    afterNextRender(() => {
      this.id = this.route.snapshot.paramMap.get('id') || '';

      this.http.get<Event>(
        `${this.api}/${this.id}`
      ).subscribe({
        next: (data) => this.event.set(data),
        error: () => this.error.set('Unable to load event')
      });
    });
  }

  updateEvent() {
    this.http.put(
      `${this.api}/${this.id}`,
      this.event(),
      { withCredentials: true }
    ).subscribe({
      next: () => {
        this.router.navigate(['/events', this.id]);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Unable to update event');
      }
    });
  }
}