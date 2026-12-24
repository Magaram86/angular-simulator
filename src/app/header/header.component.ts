import { Component, OnDestroy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnDestroy {
  companyName: string = 'РУМТИБЕТ';
  currentDate: Date = new Date();
  counter: number = 0;
  showDateTime: boolean = true;

  navigationLinks = [
    { id: 'header-home-link', title: 'Главная', path: '/' },
    { id: 'header-users-link', title: 'Пользователи', path: '/users' },
  ];

  private timerId: ReturnType<typeof setInterval> | undefined;

  constructor() {
    this.timerId = setInterval((): void => {
      this.currentDate = new Date();
    }, 1000);
  }

  incrementCounter(): void {
    this.counter++;
  }

  decrementCounter(): void {
    if (this.counter > 0) {
      this.counter--;
    }
  }

  toggleHeaderDisplay(): void {
    this.showDateTime = !this.showDateTime;
  }

  ngOnDestroy(): void {
    if (this.timerId !== undefined) {
      clearInterval(this.timerId);
    }
  }
}