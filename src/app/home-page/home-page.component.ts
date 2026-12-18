import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NotificationService } from '../notification.service';

interface ITourBenefit {
  id: number;
  title: string;
  description: string;
  icon: string;
}

interface IPopularTour {
  id: number;
  title: string;
  description: string;
  rating: number;
  price: number;
  image: string;
}

interface ITravelBlogPost {
  id: number;
  title: string;
  description: string;
  date: string;
  image: string;
}

@Component({
  selector: 'app-home-page',
  imports: [FormsModule],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent {
  readonly notificationService: NotificationService = inject(NotificationService);
  tourLocation: string = '';
  tourDate: string = '';
  tourParticipants: string = '';
  liveInputText: string = '';

  readonly tourBenefits: ITourBenefit[] = [
    {
      id: 1,
      title: 'Опытный гид',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активности.',
      icon: 'experienced-guide-icon',
    },
    {
      id: 2,
      title: 'Безопасный поход',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активности.',
      icon: 'safe-hiking-icon',
    },
    {
      id: 3,
      title: 'Лояльные цены',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активности.',
      icon: 'affordable-price-icon',
    },
  ];

  readonly popularTours: IPopularTour[] = [
    {
      id: 1,
      title: 'Озеро возле гор',
      description: 'романтическое приключение',
      rating: 4.9,
      price: 480,
      image: 'lake-near-mountains',
    },
    {
      id: 2,
      title: 'Ночь в горах',
      description: 'в компании друзей',
      rating: 4.5,
      price: 500,
      image: 'night-in-mountains',
    },
    {
      id: 3,
      title: 'Растяжка в горах',
      description: 'для тех, кто заботится о себе',
      rating: 5.0,
      price: 230,
      image: 'stretching-in-mountains',
    },
  ];

  readonly travelBlogPosts: ITravelBlogPost[] = [
    {
      id: 1,
      title: 'Красивая Италия, какая она в реальности?',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      date: '01/04/2023',
      image: 'italian-coast',
    },
    {
      id: 2,
      title: 'Долой сомнения! Весь мир открыт для вас!',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      date: '01/04/2023',
      image: 'airplane-sunset',
    },
    {
      id: 3,
      title: 'Как подготовиться к путешествию в одиночку?',
      description: 'Для современного мира базовый вектор развития предполагает.',
      date: '01/04/2023',
      image: 'european-street',
    },
    {
      id: 4,
      title: 'Индия ... летим?',
      description: 'Для современного мира базовый.',
      date: '01/04/2023',
      image: 'taj-mahal',
    },
  ];
}