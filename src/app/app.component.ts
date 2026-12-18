import { Component, inject, OnDestroy } from '@angular/core';
import './training';
import { Color } from './Color';
import { Collection } from './Collection';
import { LocalStorageService } from './local-storage.service';
import { FooterComponent } from './footer/footer.component';
import { HeaderComponent } from './header/header.component';
import { RouterOutlet } from '@angular/router';
import { MessageComponent } from './message/message.component';

@Component({
  selector: 'app-root',
  imports: [FooterComponent, HeaderComponent, RouterOutlet, MessageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnDestroy {
  private readonly localStorageService: LocalStorageService = inject(LocalStorageService);
  isLoading: boolean = true;
  numbers: number[] = [10, 20, 30, 40, 50];
  numbersCollection: Collection<number> = new Collection(this.numbers);
  names: string[] = ['Иван', 'Алексей', 'Мария'];
  namesCollection: Collection<string> = new Collection(this.names);

  private loadingTimerId: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    this.saveLastVisit();
    this.saveVisitCount();

    this.loadingTimerId = setTimeout((): void => {
      this.isLoading = false;
    }, 2000);
  }

  isPrimaryColor(color: Color): boolean {
    return color === Color.RED || color === Color.GREEN || color === Color.BLUE;
  }

  private saveLastVisit(): void {
    const currentDate: Date = new Date();
    this.localStorageService.set('lastVisit', currentDate.toString());
  }

  private saveVisitCount(): void {
    const visitCount: number = this.localStorageService.get<number>('visitCount') ?? 0;
    this.localStorageService.set('visitCount', visitCount + 1);
  }

  ngOnDestroy(): void {
    if (this.loadingTimerId !== undefined) {
      clearTimeout(this.loadingTimerId);
    }
  }
}
