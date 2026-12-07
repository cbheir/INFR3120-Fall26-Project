/*
References:
- INFR3120 Week 12 Recorded Lecture
- Week 12 posted links and material
*/
import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Events } from './pages/events/events';
import { CreateEvent } from './pages/create-event/create-event';
import { EditEvent } from './pages/edit-event/edit-event';
import { EventDetails } from './pages/event-details/event-details';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    { path: 'events', component: Events },
    { path: 'events/create', component: CreateEvent },
    { path: 'events/:id/edit', component: EditEvent },
    { path: 'events/:id', component: EventDetails }
];