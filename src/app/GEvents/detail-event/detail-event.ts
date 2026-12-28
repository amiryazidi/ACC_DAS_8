import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-detail-event',
  imports: [],
  templateUrl: './detail-event.html',
  styleUrl: './detail-event.css',
})
export class DetailEvent {

  id !: number;

  //1- injecter le service ActivatedRoute pour accéder aux paramètres de l'URL
  private act = inject(ActivatedRoute);
  //2- recuperer l'id de l'événement à partir de l'URL

  ngOnInit(){
  this.id=Number(this.act.snapshot.params['id'])
  }
}
