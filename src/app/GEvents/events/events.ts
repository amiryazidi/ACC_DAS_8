import { UpperCasePipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-events',
  imports: [UpperCasePipe, FormsModule, RouterLink],
  templateUrl: './events.html',
  styleUrl: './events.css',
})
export class Events {
  recherche = '';
  events = signal([
    { id: 1, name: 'Event 1', description:"Description for Event 1", date: '2024-06-01', price: 100 ,like: 0 ,nbrPlace: 5 },
    { id: 2, name: 'Event 2', description:"Description for Event 2", date: '2024-06-15', price: 150 ,like: 0 , nbrPlace: 75 },
    { id: 3, name: 'Event 3', description:"Description for Event 3", date: '2024-07-01', price: 200 ,like: 0 , nbrPlace: 100 }
  ]);  // decalarer siganl  for events list

  reserver(id:number){

    this.events.update(events => events.map(event => event.id === id ?
      { ...event, nbrPlace: event.nbrPlace - 1 } : event))
  }

  rechercher() {
    return this.events().filter(event =>
      event.name.toLowerCase().includes(this.recherche.toLowerCase())
    );
  }
}
