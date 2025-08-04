import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Profile } from './pages/profile/profile';

export const routes: Routes = [
    { path: '', component: Home }, // Colocar siempre primero la ruta vacía
    { path: 'profile', component: Profile },
    { path: '**', component: Home }, // Cualquier página no definida irá a Home. Colocar siempre en último lugar
];
