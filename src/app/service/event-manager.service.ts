import { Injectable } from '@angular/core';
import {BehaviorSubject, Observable, Observer} from 'rxjs';
import {share } from 'rxjs/operators';
import {EventWithContent} from '../model/event-with-content-model';
/**
 * An utility class to manage RX events
 */
@Injectable({
  providedIn: 'root'
})
export class EventManager {
  observable: Observable<EventWithContent<any> | string>;
  observer: Observer<EventWithContent<any> | string>;

  private sidebarState = new BehaviorSubject<boolean>(true);

  constructor() {
    this.observable = Observable.create((observer: Observer<EventWithContent<any> | string>) => {
      this.observer = observer;
    }).pipe(share());
  }

  sidebarState$ = this.sidebarState.asObservable();

  toggleSidebar() {
    this.sidebarState.next(!this.sidebarState.value);
  }/**
   * Method to broadcast the event to observer
   */
  broadcast(event: EventWithContent<any> | string): void {
    if (this.observer) {
      this.observer.next(event);
    }
  }
}
