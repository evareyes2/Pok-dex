import { Routes } from '@angular/router';
import { PokemonListComponent } from './pages/pokemon-list/pokemon-list.component';

export const routes: Routes = [
  {
    path: '',
    component: PokemonListComponent,
    children: [
      {
        path: 'pokemon/:name',
        loadComponent: () => import('./components/pokemon-detail/pokemon-detail.component').then(m => m.PokemonDetailComponent)
      }
    ]
  },
  { path: '**', redirectTo: '' }
];