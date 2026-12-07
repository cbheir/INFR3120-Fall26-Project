import { Component, afterNextRender, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

interface Event {
  _id: string;
  name: string;
  date: string;
  location: string;
  description: string;
}

@Component({
  imports: [RouterLink],
  selector: 'app-events',
  styleUrl: './events.css',
  templateUrl: './events.html',
})
export class Events {
  events = signal<Event[]>([]);
  loading = signal(true);
  error = signal('');

  constructor(private http: HttpClient) {
    afterNextRender(() => {
      this.http.get<Event[]>(
        'https://curate-backend-div3.onrender.com/api/events'
      ).subscribe({
        next: (data) => {
          this.events.set(data);
          this.loading.set(false);
        },
        error: () => {
          this.error.set('Unable to load events.');
          this.loading.set(false);
        }
      });
    });
  }
}