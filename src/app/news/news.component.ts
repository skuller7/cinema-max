import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

interface NewsItem {
  label: string;
  title: string;
  description: string;
  image: string;
  date: string;
}

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './news.component.html',
  styleUrl: './news.component.css'
})
export class NewsComponent {
  newsItems: NewsItem[] = [
    {
      label: 'BIG SCREEN EVENT',
      title: 'New Movie in 8K FULL HD',
      description: 'Experience the latest blockbusters like never before. Our state-of-the-art 8K laser projection delivers crystal-clear visuals across a screen that fills your entire field of vision. Paired with immersive Dolby Atmos surround sound, this is cinema reimagined.',
      image: 'assets/img/banner-cinema.webp',
      date: 'NOW SHOWING'
    },
    {
      label: 'ANNOUNCEMENT',
      title: 'New Mobile Application Available',
      description: 'Book tickets, browse showtimes, and unlock exclusive member offers — all from your pocket. Our brand-new app is available now on iOS and Android. Sign in with your existing account and get 10% off your first mobile booking.',
      image: 'assets/img/blue-movie-cinema-banner-design-260nw-1402192079.webp',
      date: 'DOWNLOAD NOW'
    },
    {
      label: 'PREMIUM EXPERIENCE',
      title: 'VIP Seating & Gourmet Snacks',
      description: 'Upgrade your night out with our premium VIP auditorium. Recline in luxury heated seats, order gourmet food and cocktails directly to your seat, and enjoy priority entry. Perfect for date nights, birthdays, and special celebrations.',
      image: 'assets/img/Batman.jfif',
      date: 'BOOK VIP'
    }
  ];
}
