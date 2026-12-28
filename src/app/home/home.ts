import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [FormsModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  title = '4 DAS I8 ';

  color = '#0dcaf0';

  enrigistrer() {
    alert('hello');
  }
  save() {
    alert('Couleur sélectionnée : ' + this.color);
  }

}
