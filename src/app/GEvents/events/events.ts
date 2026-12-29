import { UpperCasePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { EventM } from '../../models/events';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { EventS } from '../../services/event-s';

@Component({
  selector: 'app-events',
  imports: [UpperCasePipe, FormsModule, RouterLink],
  templateUrl: './events.html',
  styleUrl: './events.css',
})
export class Events {
  recherche = '';

  // 1 injecter le service EventS
  private eventsS = inject(EventS);
  Listevents: EventM[] = []

  ngOnInit(){
    this.eventsS.getEvents().subscribe(
      data => {
        this.Listevents = data;
        console.log(this.Listevents);
      }
    );
  }

  reserver(id:number){

    this.Listevents = this.Listevents.map(event => event.id === id ?
      { ...event, nbrPlace: event.nbrPlace - 1 } : event)
  }

  rechercher() {
    return this.Listevents.filter((event: EventM) =>
      event.name.toLowerCase().includes(this.recherche.toLowerCase())
    );
  }
}
