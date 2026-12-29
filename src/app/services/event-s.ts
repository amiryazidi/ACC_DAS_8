import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { EventM } from '../models/events';

@Injectable({
  providedIn: 'root',
})
export class EventS {

  // déclarer un signal pour la liste des événements


  api="http://localhost:3000/events"
  //1-injecter le http client
  private http = inject(HttpClient);

  //2-définir une méthode pour récupérer les événements depuis le serveur
  getEvents(){
    return this.http.get<EventM[]>(this.api);
  }

  getEventById(id: number){
    return this.http.get<EventM>(this.api + '/' + id)
  }

  addEvent(event: EventM){
    return this.http.post<EventM>(this.api, event);
  }
}
