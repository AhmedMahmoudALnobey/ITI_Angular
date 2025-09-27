import { Component } from '@angular/core';
import { Parent } from './components/parent/parent';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Parent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'LAB4';
}
