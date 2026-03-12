# Cinemax - Cinema Ticket Shop

A full-featured cinema ticket shop frontend built with Angular 18. The application allows users to browse movies, view trailers, read news, search for films, manage gift cards, and handle authentication.

## Tech Stack

- Angular 18.2 (standalone components, no NgModules)
- Angular Material 18 (UI components throughout)
- SweetAlert2 (confirmation dialogs on signup)
- TypeScript 5.5
- Karma / Jasmine (unit testing)

## Project Structure

```
src/app/
  home/               Landing page with cinematic hero banner and feature highlights
  now-showing/        Currently airing movies fetched from OMDB API
  movie-details/      Individual movie detail page (routed by movie title)
  trailer/            Multiple movie trailers with YouTube embeds, scene images, and Book Now buttons
  coming-soon/        Upcoming releases section
  news/               Cinema event news with banner image and event-style layout
  gift-card/          Gift card purchase and balance check page
  search/             Movie search with filters and paginated results table
  search-container/   Reusable search form component (accepts filter arrays as @Input)
  login/              Split-panel login page (form left, cinema image right)
  signup/             Split-panel signup page (image left, registration form right)
  about/              About page
  profile/            User profile page
  model/              User model interface
  data.service.ts     Movie data service (OMDB API with hardcoded fallback)
  user.service.ts     User authentication service (localStorage persistence, Singleton pattern)
  app.routes.ts       Application routing configuration
```

## Routing

| Path | Component |
|---|---|
| `/` | HomeComponent |
| `/now-showing` | NowShowingComponent |
| `/movie/:name` | MovieDetailsComponent |
| `/trailer` | TrailerComponent |
| `/coming-soon` | ComingSoonComponent |
| `/news` | NewsComponent |
| `/gift-cards` | GiftCardComponent |
| `/search` | SearchComponent |
| `/login` | LoginComponent |
| `/signup` | SignupComponent |
| `/about` | AboutComponent |
| `/profile` | ProfileComponent |
| `**` | Redirects to `/` |

## Data Layer

All data is currently client-side only — no backend is required to run the app.

- `DataService` fetches movie data from the OMDB API with a hardcoded fallback array if the API is unavailable.
- `UserService` stores registered users as JSON in `localStorage`. The active session is stored as an email string in `sessionStorage`. Implements a manual Singleton via `UserService.getInstance()`.
- User passwords are stored in plaintext (localStorage only, no backend). This will be replaced with BCrypt hashing once the Spring Boot backend is integrated.

## Features

- Cinematic dark theme with purple/blue accent colors throughout
- Hero banner on the home page with cinematic imagery
- Movie cards on the Now Showing page with posters from OMDB
- Movie detail pages routed by encoded movie title
- Trailer section with YouTube embeds, scene images, and direct booking links
- News section with event-style banner layout
- Gift card section with full-width banner, Buy and Check buttons, and terms info
- Search with 7 filter fields (title, genre, duration, director, actor, price, rating) and paginated Material table results
- Login page with split-panel layout (form + cinema image)
- Signup page with split-panel layout (image + registration form) and SweetAlert2 confirmation
- User profile page

## Running the App

```bash
npm install
npm start        # Dev server at http://localhost:4200
npm run build    # Production build
npm test         # Run Karma/Jasmine tests in Chrome
```

## Planned Backend Integration

The frontend is designed to integrate with a Java Spring Boot backend.

- **Backend:** Spring Boot 3.x, Java 21, Maven
- **Database:** MariaDB
- **Auth:** JWT tokens, BCrypt password hashing
- **Communication:** REST API on `http://localhost:8080/api/`, Angular HttpClient
- **CORS:** Spring Boot configured to allow requests from `http://localhost:4200`

Planned backend services: authentication (register/login/JWT), movie CRUD and search, showtimes, bookings, gift card balance management.
