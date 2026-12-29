import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { EventS } from '../../services/event-s';
import { EventM } from '../../models/events';

@Component({
  selector: 'app-detail-event',
  imports: [RouterLink, DatePipe, UpperCasePipe],
  templateUrl: './detail-event.html',
  styleUrl: './detail-event.css',
})
export class DetailEvent implements OnInit {
  event: EventM | undefined;
  id!: number;

  //1- injecter le service ActivatedRoute pour accéder aux paramètres de l'URL
  private act = inject(ActivatedRoute);
  private eventS = inject(EventS);

  //2- récupérer l'id de l'événement à partir de l'URL
  ngOnInit() {
    this.id = this.act.snapshot.params['id'];
   // this.event = this.eventS.getEventById(this.id);
   this.eventS.getEventById(this.id).subscribe(
    data => {
      this.event = data;
      console.log(this.event);
    }
   )
  }
}
