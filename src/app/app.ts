import { Component, signal } from '@angular/core';
import { ReminderComponent } from "./reminder/reminder";

@Component({
  selector: 'app-root',
  imports: [ReminderComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('remember-all');
}
