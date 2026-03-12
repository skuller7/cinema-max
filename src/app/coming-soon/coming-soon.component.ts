import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { DataService } from '../data.service';

@Component({
  selector: 'app-coming-soon',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  templateUrl: './coming-soon.component.html',
  styleUrl: './coming-soon.component.css'
})
export class ComingSoonComponent implements OnInit {
  movies: any[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.loadMovies();
  }

  async loadMovies(): Promise<void> {
    try {
      const all = await this.dataService.getMovies();
      this.movies = all.slice(4, 8); // next four as placeholder
    } catch (e) {
      console.error('Failed to load coming soon movies', e);
      this.movies = [];
    }
  }
}