import { Injectable } from '@angular/core';
import { BehaviorSubject, interval } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TimeService {
    private currentTime$ = new BehaviorSubject<Date>(new Date());
    private runFast$ = new BehaviorSubject<boolean>(false);

    constructor() {
        interval(1000).subscribe(() => {
            const speed = this.runFast$.value ? 60000 : 1000;
            const next = new Date(this.currentTime$.value.getTime() + speed);
            this.currentTime$.next(next);
        });
    }

    toggleFastMode() {
        this.runFast$.next(!this.runFast$.value);
    }

    isFastMode() {
        return this.runFast$.asObservable();
    }

    getTime() {
        return this.currentTime$.asObservable();
    }
}
