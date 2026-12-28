import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Home} from './home/home'
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { Events } from './GEvents/events/events';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, Header, Footer, Events,Events],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ProjectDAAS');
}
