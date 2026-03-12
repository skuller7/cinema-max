import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';

interface Trailer {
  title: string;
  embedUrl: string;
  safeUrl: SafeResourceUrl;
  images: string[];
  movieId: string;
}

@Component({
  selector: 'app-trailer',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './trailer.component.html',
  styleUrl: './trailer.component.css'
})
export class TrailerComponent {
  trailers: Trailer[] = [
    {
      title: 'Avengers: Endgame',
      embedUrl: 'https://www.youtube.com/embed/TcMBFSGVi1c',
      safeUrl: null as any,
      images: ['assets/img/League.jfif', 'assets/img/interstellar.jpg'],
      movieId: 'Avengers: Endgame'
    },
    {
      title: 'The Batman',
      embedUrl: 'https://www.youtube.com/embed/mqqft2x_Aa4',
      safeUrl: null as any,
      images: ['assets/img/Batman.jfif', 'assets/img/matrix.jpg'],
      movieId: 'The Batman'
    },
    {
      title: 'Spider-Man: No Way Home',
      embedUrl: 'https://www.youtube.com/embed/JfVOs4VSpmA',
      safeUrl: null as any,
      images: ['assets/img/JohnWick.jfif', 'assets/img/insidious.jpg'],
      movieId: 'Spider-Man: No Way Home'
    }
  ];

  constructor(private sanitizer: DomSanitizer, private router: Router) {
    this.trailers.forEach(trailer => {
      trailer.safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(trailer.embedUrl);
    });
  }

  bookNow(movieId: string): void {
    this.router.navigate(['/movie', encodeURIComponent(movieId)]);
  }
}
