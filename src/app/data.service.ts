import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private omdbApiKey = '6034e904';
  private omdbBaseUrl = 'http://www.omdbapi.com/';

  constructor() { }

  // Popular movie titles to fetch from OMDB
  private popularMovieTitles = [
    'The Shawshank Redemption',
    'The Godfather',
    'The Dark Knight',
    'Pulp Fiction',
    'Forrest Gump',
    'Inception',
    'The Matrix',
    'Interstellar',
    'The Batman',
    'John Wick',
    'Justice League',
    'Insidious',
    'Dune',
    'Avatar',
    'Avengers: Endgame',
    'Spider-Man: No Way Home'
  ];

  async getMovies(): Promise<any[]> {
    try {
      const movies = await Promise.all(
        this.popularMovieTitles.slice(0, 16).map(title => this.fetchMovieFromOMDB(title))
      );

      // Filter out any failed requests and return successful ones
      return movies.filter(movie => movie && movie.Response !== 'False');
    } catch (error) {
      console.error('Error fetching movies from OMDB:', error);
      return this.getFallbackMovies();
    }
  }

  private async fetchMovieFromOMDB(title: string): Promise<any> {
    try {
      const response = await fetch(
        `${this.omdbBaseUrl}?t=${encodeURIComponent(title)}&apikey=${this.omdbApiKey}`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.Response === 'True') {
        return {
          name: data.Title,
          image: data.Poster !== 'N/A' ? data.Poster : 'assets/img/default-movie.jpg',
          description: data.Plot !== 'N/A' ? data.Plot : 'No description available.',
          releaseDate: data.Released !== 'N/A' ? data.Released : 'Unknown',
          duration: data.Runtime !== 'N/A' ? data.Runtime : 'Unknown',
          type: data.Genre !== 'N/A' ? data.Genre.split(', ')[0] : 'Movie', // Take first genre
          director: data.Director !== 'N/A' ? data.Director : 'Unknown',
          actors: data.Actors !== 'N/A' ? data.Actors.split(', ') : ['Unknown'],
          rating: data.imdbRating !== 'N/A' ? parseFloat(data.imdbRating) : 0,
          price: this.generatePrice(data.imdbRating) // Generate price based on rating
        };
      }

      return null;
    } catch (error) {
      console.error(`Error fetching movie "${title}":`, error);
      return null;
    }
  }

  private generatePrice(imdbRating: string): number {
    if (imdbRating === 'N/A') return 600;

    const rating = parseFloat(imdbRating);
    // Higher rated movies cost more
    if (rating >= 8.5) return 1200;
    if (rating >= 8.0) return 1000;
    if (rating >= 7.5) return 800;
    if (rating >= 7.0) return 700;
    return 600;
  }

  // Fallback hardcoded movies in case API fails
  private getFallbackMovies(): any[] {
    return [
      {
        name: 'The Shawshank Redemption',
        image: 'assets/img/Batman.jfif',
        description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
        releaseDate: '14 Oct 1994',
        duration: '142 min',
        type: 'Drama',
        director: 'Frank Darabont',
        actors: ['Tim Robbins', 'Morgan Freeman', 'Bob Gunton'],
        price: 800,
        rating: 9.3
      },
      {
        name: 'The Godfather',
        image: 'assets/img/JohnWick.jfif',
        description: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
        releaseDate: '24 Mar 1972',
        duration: '175 min',
        type: 'Crime',
        director: 'Francis Ford Coppola',
        actors: ['Marlon Brando', 'Al Pacino', 'James Caan'],
        price: 750,
        rating: 9.2
      },
      {
        name: 'The Dark Knight',
        image: 'assets/img/League.jfif',
        description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.',
        releaseDate: '18 Jul 2008',
        duration: '152 min',
        type: 'Action',
        director: 'Christopher Nolan',
        actors: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart'],
        price: 900,
        rating: 9.0
      },
      {
        name: 'Pulp Fiction',
        image: 'assets/img/matrix.jpg',
        description: 'The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.',
        releaseDate: '14 Oct 1994',
        duration: '154 min',
        type: 'Crime',
        director: 'Quentin Tarantino',
        actors: ['John Travolta', 'Uma Thurman', 'Samuel L. Jackson'],
        price: 850,
        rating: 8.9
      },
      {
        name: 'Forrest Gump',
        image: 'assets/img/insidious.jpg',
        description: 'The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man.',
        releaseDate: '06 Jul 1994',
        duration: '142 min',
        type: 'Drama',
        director: 'Robert Zemeckis',
        actors: ['Tom Hanks', 'Robin Wright', 'Gary Sinise'],
        price: 700,
        rating: 8.8
      },
      {
        name: 'Inception',
        image: 'assets/img/interstellar.jpg',
        description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
        releaseDate: '16 Jul 2010',
        duration: '148 min',
        type: 'Sci-Fi',
        director: 'Christopher Nolan',
        actors: ['Leonardo DiCaprio', 'Marion Cotillard', 'Tom Hardy'],
        price: 950,
        rating: 8.8
      },
      {
        name: 'The Matrix',
        image: 'assets/img/matrix.jpg',
        description: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
        releaseDate: '31 Mar 1999',
        duration: '136 min',
        type: 'Sci-Fi',
        director: 'Lana Wachowski',
        actors: ['Keanu Reeves', 'Laurence Fishburne', 'Carrie-Anne Moss'],
        price: 800,
        rating: 8.7
      },
      {
        name: 'Interstellar',
        image: 'assets/img/interstellar.jpg',
        description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
        releaseDate: '07 Nov 2014',
        duration: '169 min',
        type: 'Sci-Fi',
        director: 'Christopher Nolan',
        actors: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'],
        price: 900,
        rating: 8.6
      },
      {
        name: 'The Batman',
        image: 'assets/img/Batman.jfif',
        description: 'When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city\'s hidden corruption.',
        releaseDate: '04 Mar 2022',
        duration: '176 min',
        type: 'Action',
        director: 'Matt Reeves',
        actors: ['Robert Pattinson', 'Zoë Kravitz', 'Jeffrey Wright'],
        price: 1000,
        rating: 7.8
      },
      {
        name: 'John Wick',
        image: 'assets/img/JohnWick.jfif',
        description: 'An ex-hit-man comes out of retirement to track down the gangsters that killed his dog and took everything from him.',
        releaseDate: '24 Oct 2014',
        duration: '101 min',
        type: 'Action',
        director: 'Chad Stahelski',
        actors: ['Keanu Reeves', 'Michael Nyqvist', 'Alfie Allen'],
        price: 750,
        rating: 7.4
      },
      {
        name: 'Justice League',
        image: 'assets/img/League.jfif',
        description: 'Fueled by his restored faith in humanity and inspired by Superman\'s selfless act, Bruce Wayne enlists the help of his new-found ally, Diana Prince.',
        releaseDate: '17 Nov 2017',
        duration: '120 min',
        type: 'Action',
        director: 'Zack Snyder',
        actors: ['Ben Affleck', 'Gal Gadot', 'Jason Momoa'],
        price: 850,
        rating: 6.1
      },
      {
        name: 'Insidious',
        image: 'assets/img/insidious.jpg',
        description: 'A family discovers that dark spirits have invaded their home through a demonic doorway from the spirit world.',
        releaseDate: '14 Sep 2010',
        duration: '103 min',
        type: 'Horror',
        director: 'James Wan',
        actors: ['Patrick Wilson', 'Rose Byrne', 'Ty Simpkins'],
        price: 650,
        rating: 6.8
      },
      {
        name: 'Dune',
        image: 'assets/img/Batman.jfif',
        description: 'Paul Atreides, a brilliant and gifted young man born into a great destiny beyond his understanding, must travel to the most dangerous planet.',
        releaseDate: '22 Oct 2021',
        duration: '155 min',
        type: 'Sci-Fi',
        director: 'Denis Villeneuve',
        actors: ['Timothée Chalamet', 'Rebecca Ferguson', 'Zendaya'],
        price: 950,
        rating: 8.0
      },
      {
        name: 'Avatar',
        image: 'assets/img/JohnWick.jfif',
        description: 'A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders and protecting the world.',
        releaseDate: '18 Dec 2009',
        duration: '162 min',
        type: 'Sci-Fi',
        director: 'James Cameron',
        actors: ['Sam Worthington', 'Zoe Saldana', 'Sigourney Weaver'],
        price: 800,
        rating: 7.8
      },
      {
        name: 'Avengers: Endgame',
        image: 'assets/img/League.jfif',
        description: 'After the devastating events of Avengers: Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more.',
        releaseDate: '26 Apr 2019',
        duration: '181 min',
        type: 'Action',
        director: 'Anthony Russo',
        actors: ['Robert Downey Jr.', 'Chris Evans', 'Mark Ruffalo'],
        price: 1100,
        rating: 8.4
      },
      {
        name: 'Spider-Man: No Way Home',
        image: 'assets/img/matrix.jpg',
        description: 'With Spider-Man\'s identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear.',
        releaseDate: '17 Dec 2021',
        duration: '148 min',
        type: 'Action',
        director: 'Jon Watts',
        actors: ['Tom Holland', 'Zendaya', 'Benedict Cumberbatch'],
        price: 1000,
        rating: 8.2
      }
    ];
  }

  // Legacy methods for backward compatibility
  public getmovieName(): string[] {
    return this.popularMovieTitles;
  }

  public getmovieType(): string[] {
    return [
      'Comedy', 'Drama', 'Action', 'Sci-fi', 'Horror', 'Crime', 'Thriller', 'Adventure'
    ]
  }

  public getmovieDuration(): any[] {
    return [
      100, 120, 140, 160, 180, 200
    ]
  }

  public getmovieDirector(): string[] {
    return [
      'Martin Scorsese', 'Sam Esmail', 'Christopher Nolan', 'Joel Coen', 'Clint Eastwood', 'Peter Jackson'
    ]
  }

  public getmovieActors(): string[] {
    return [
      'Rami Malek', 'Bryan Cranston', 'Dean Norris', 'Christian Slater', 'Steve Carrel', 'Rainn Wilson', 'Joaquin Phoenix', 'Eddie Murphy'
    ]
  }

  public getmoviePrice(): any[] {
    return [
      500, 600, 700, 800, 1000, 1200
    ]
  }

  public getmovieRating(): any[] {
    return [
      1.0, 2.0, 3.0, 4.0, 5.0
    ]
  }
}

