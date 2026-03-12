# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start          # Run dev server at http://localhost:4200
npm run build      # Production build
npm test           # Run Karma/Jasmine tests in Chrome
npm run watch      # Dev build with watch mode
```

To run a single test file, use the Karma config or add `fdescribe`/`fit` to focus a specific suite/spec.

## Architecture

This is an **Angular 18 standalone-components app** — there are no NgModules. Every component declares its own `imports` array directly in the `@Component` decorator.

### Data layer (no backend)
All data is client-side only:
- **`DataService`** (`src/app/data.service.ts`) — returns hardcoded arrays for movie names, types, durations, directors, actors, prices, and ratings. No HTTP calls anywhere.
- **`UserService`** (`src/app/user.service.ts`) — persists users as JSON in `localStorage`; active session stored as an email string in `sessionStorage`. Implements a manual Singleton (`UserService.getInstance()`) despite also being declared `providedIn: 'root'`. Components access it via `UserService.getInstance()`, not Angular DI injection.

### User model
`src/app/model/user.model.ts` — plain interface with `email`, `name`, `password` (stored plaintext).

### Routing (`src/app/app.routes.ts`)
| Path | Component |
|---|---|
| `/` | HomeComponent |
| `/about` | AboutComponent |
| `/login` | LoginComponent |
| `/signup` | SignupComponent |
| `/search` | SearchComponent |
| `/search-container` | SearchContainerComponent |
| `/profile` | ProfileComponent |
| `**` | redirects to `/` |

### Search flow
`SearchContainerComponent` is a reusable search form (accepts movie filter arrays as `@Input()`). It is embedded inside `SearchComponent`, which owns the data and reads query params from the URL. When a search is submitted from `SearchContainerComponent`, it navigates to `/search`.

### UI libraries
- **Angular Material 18** — used throughout for cards, buttons, inputs, selects, tables, paginator, toolbar, icons
- **SweetAlert2** — used in `SignupComponent` (confirmation dialog) and `SearchComponent` (success alert); `LoginComponent` still uses plain `alert()`
