import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { NowShowingComponent } from './now-showing/now-showing.component';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { SearchContainerComponent } from './search-container/search-container.component';
import { SearchComponent } from './search/search.component';
import { ProfileComponent } from './profile/profile.component';
import { MovieDetailsComponent } from './movie-details/movie-details.component';
import { TrailerComponent } from './trailer/trailer.component';
import { ComingSoonComponent } from './coming-soon/coming-soon.component';
import { GiftCardComponent } from './gift-card/gift-card.component';
import { AdminComponent } from './admin/admin.component';

export const routes: Routes = [
    {path: '', component: HomeComponent },
    {path: 'now-showing', component: NowShowingComponent},
    {path: 'trailer', component: TrailerComponent},
    {path: 'coming-soon', component: ComingSoonComponent},
    {path: 'gift-cards', component: GiftCardComponent},
    {path: 'login', component: LoginComponent},
    {path: 'signup', component: SignupComponent},
    {path: 'search', component: SearchComponent},
    {path: 'search-container', component: SearchContainerComponent},
    {path: 'profile', component: ProfileComponent},
    {path: 'movie/:name', component: MovieDetailsComponent},
    {path: 'admin', component: AdminComponent},
    {path: '**', redirectTo: ''}
];
