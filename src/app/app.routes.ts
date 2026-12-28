import { Routes } from '@angular/router';
import { Home } from './home/home';
import { NotFound } from './not-found/not-found';
import { Events } from './GEvents/events/events';
import { DetailEvent } from './GEvents/detail-event/detail-event';
import { Login } from './users/login/login';

export const routes: Routes = [

  // path par défaut
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path : 'home' , component : Home},

  //{path : 'events' , component: Events},
  // route parametre
  //{path : 'detail/:id', component: DetailEvent},
     { path : 'login', component: Login },
  // lazy loading
  {
    path: 'events',
    loadChildren: () => import('./GEvents/events.routes').then(m => m.EVENT_ROUTES)
  },


  //path notfound
    { path : '**' , component : NotFound},
];
