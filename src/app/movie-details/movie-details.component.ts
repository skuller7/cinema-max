import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { CommonModule } from '@angular/common';
import { DataService } from '../data.service';

@Component({
  selector: 'app-movie-details',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, MatListModule, CommonModule],
  templateUrl: './movie-details.component.html',
  styleUrl: './movie-details.component.css'
})
export class MovieDetailsComponent implements OnInit {
  movie: any;

  constructor(
    private route: ActivatedRoute,
    private dataService: DataService
  ) {}

  ngOnInit(): void {
    const movieName = decodeURIComponent(this.route.snapshot.paramMap.get('name') || '');
    if (movieName) {
      this.loadMovieDetails(movieName);
    }
  }

  async loadMovieDetails(movieName: string): Promise<void> {
    try {
      const movies = await this.dataService.getMovies();
      this.movie = movies.find(m => m.name === movieName);
    } catch (error) {
      console.error('Error loading movie details:', error);
      this.movie = null;
    }
  }
}