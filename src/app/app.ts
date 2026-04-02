import { Component, signal } from '@angular/core';
<<<<<<< HEAD
import { RouterOutlet, RouterLinkWithHref, RouterLink } from '@angular/router';
import { First } from "./first/first";
import { Second } from "./second/second";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
=======
import { RouterOutlet, RouterLink } from '@angular/router';
import { First } from "./first/first";
import { Second } from "./second/second";
import { Pnf } from './pnf/pnf';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterLink],
>>>>>>> 4f2996e548b3b345959910bd42e4c4202f4b1770
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('TestProject');
}
