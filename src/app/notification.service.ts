import { Injectable } from '@angular/core';
import { INotification } from './notification.interface';
import { NotificationType } from './notification-type';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  messages: INotification[] = [];
  private nextId: number = 1;

  showWarn(text: string): void {
    this.addMessage(NotificationType.WARN, text);
  }

  showError(text: string): void {
    this.addMessage(NotificationType.ERROR, text);
  }

  showSuccess(text: string): void {
    this.addMessage(NotificationType.SUCCESS, text);
  }

  showInfo(text: string): void {
    this.addMessage(NotificationType.INFO, text);
  }

  private addMessage(type: NotificationType, text: string): void {
    const message: INotification = {
      id: this.nextId++,
      type,
      text,
    };

    this.messages = [message, ...this.messages];
    setTimeout((): void => {
      this.closeMessage(message.id);
    }, 5000);
  }

  closeMessage(id: number): void {
    this.messages = this.messages.filter(
      (message: INotification): boolean => message.id !== id
    );
  }
}
