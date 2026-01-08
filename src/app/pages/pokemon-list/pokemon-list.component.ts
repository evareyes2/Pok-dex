import { Component, OnInit, inject, signal } from '@angular/core';
import { PokemonService } from '../../services/pokemon.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './pokemon-list.component.html',
  styleUrl: './pokemon-list.component.scss',
})
export class PokemonListComponent implements OnInit {
  private pokemonService = inject(PokemonService);

  pokemonList = signal<any[]>([]);
  loading = signal(true);

  ngOnInit() {
    this.pokemonService.get30RandomPokemons().subscribe({
      next: (data) => {
        this.pokemonList.set(data);
        this.loading.set(false);
      }
    });
  }

  capitalize(name: string) {
    return name.charAt(0).toUpperCase() + name.slice(1);
  }

  backgroundColor: string = '#1a1a2e';

  // colores pokemon
  typeColors: { [key: string]: string } = {
    grass: '#4ade80',
    fire: '#f87171',
    water: '#60a5fa',
    bug: '#a78bfa',
    psychic: '#f472b6',
    normal: '#94a3b8',
    electric: '#fbbf24',
    poison: '#a855f7',
    dragon: '#c617f1ff',
    rock: '#48694cff',
    dark: '#502143ff',
    steel: '#a89da5ff',
    ice: '#27eff6ff',
    ghost: '#8400ffff',
    ground: '#8f7230ff',
    flying: '#3089b6ff',
  };

  getPokemonColor(type: string): string {
    return this.typeColors[type] || '#ffffff';
  }
}