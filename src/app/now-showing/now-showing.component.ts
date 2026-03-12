import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { DataService } from '../data.service';

@Component({
  selector: 'app-now-showing',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, MatIconModule, CommonModule, RouterLink],
  templateUrl: './now-showing.component.html',
  styleUrl: './now-showing.component.css'
})
export class NowShowingComponent implements OnInit {
  movies: any[] = [];
  popularMovies: any[] = [];
  loading = true;

  constructor(private dataService: DataService, private router: Router) {}

  ngOnInit(): void {
    this.loadMovies();
  }

  async loadMovies(): Promise<void> {
    try {
      this.movies = await this.dataService.getMovies();
      this.popularMovies = this.movies.slice(0, 4);
    } catch (error) {
      console.error('Error loading movies:', error);
      this.movies = [];
      this.popularMovies = [];
    } finally {
      this.loading = false;
    }
  }

  navigateToMovie(movieName: string): void {
    this.router.navigate(['/movie', encodeURIComponent(movieName)]);
  }
}
