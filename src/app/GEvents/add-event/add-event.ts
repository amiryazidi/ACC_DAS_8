import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EventS } from '../../services/event-s';

@Component({
  selector: 'app-add-event',
  imports: [ReactiveFormsModule],
  templateUrl: './add-event.html',
  styleUrl: './add-event.css',
})
export class AddEvent {

  private eventS = inject(EventS);
  private router = inject(Router);

  formEvent = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    description: new FormControl('', [Validators.required, Validators.minLength(10)]),
    date: new FormControl('', [Validators.required]),
    price: new FormControl<number | null>(null, [Validators.required, Validators.min(0)]),
    nbrPlace: new FormControl<number | null>(null, [Validators.required, Validators.min(1), Validators.pattern('^[0-9]+$')]),
  });

  save() {
    this.eventS.addEvent(this.formEvent.value as any).subscribe(
      data => {
        console.log(data);
        this.router.navigate(['/events']);
      }
    )
  }
}
