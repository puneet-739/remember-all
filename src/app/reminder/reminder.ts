import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Reminder } from './reminder.model';
import { AsyncPipe, DatePipe } from '@angular/common';
import { TimeService } from './time.service';
import { BehaviorSubject, combineLatest, map } from 'rxjs';

@Component({
  selector: 'app-reminder',
  imports: [FormsModule, DatePipe, AsyncPipe],
  templateUrl: './reminder.html'
})
export class ReminderComponent {
  private readonly timeService = inject(TimeService);
  private remindersSubject = new BehaviorSubject<Reminder[]>([]);
  reminders$ = this.remindersSubject.asObservable();

  currentTime = this.timeService.getTime();
  runFast = false;

  constructor() {
    this.timeService.isFastMode().subscribe(isFastMode => {
      this.runFast = isFastMode;
    });
  }

  title = '';
  selectedTime = '';

  toggleFastMode() {
    this.timeService.toggleFastMode();
  }

  checkedReminders$ = combineLatest([
    this.reminders$,
    this.timeService.getTime()
  ]).pipe(
    map(([reminders, currentTime]) =>
      reminders.map(reminder => ({
        ...reminder,
        completed:
          reminder.completed ||
          this.isTimePassed(reminder.time, currentTime)
      }))
    )
  );

  addReminder() {
    const reminders = this.remindersSubject.value;
    this.remindersSubject.next([
      ...reminders,
      { id: Date.now(), title: this.title, time: this.selectedTime, completed: false }
    ]);

    this.title = '';
    this.selectedTime = '';
  }

  deleteReminder(id: number) {
    const updated = this.remindersSubject.value.filter(
      reminder => reminder.id !== id
    );

    this.remindersSubject.next(updated);
  }

  private isTimePassed(reminderTime: string, now: Date): boolean {
    const [h, m] = reminderTime.split(':').map(Number);

    const reminderDate = new Date(now);
    reminderDate.setHours(h, m, 0, 0);

    return reminderDate.getTime() <= now.getTime();
  }
}
