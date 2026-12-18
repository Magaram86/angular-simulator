import { Component, inject } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { NotificationService } from '../notification.service';

@Component({
  selector: 'app-message',
  imports: [NgTemplateOutlet],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
})
export class MessageComponent {
  readonly notificationService: NotificationService = inject(NotificationService);
}