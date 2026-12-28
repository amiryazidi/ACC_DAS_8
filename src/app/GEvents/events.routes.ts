
import { Routes } from '@angular/router';
import { Events } from './events/events';
import { DetailEvent } from './detail-event/detail-event';


export const EVENT_ROUTES: Routes = [
  { path: '', component: Events },
  { path: 'detail/:id', component: DetailEvent }
];
