import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router'; 
import { CommonModule } from '@angular/common'; 
import { PokemonService } from '../../services/pokemon.service';
@Component({
  selector: 'app-pokemon-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './pokemon-detail.component.html',
  styleUrl: './pokemon-detail.component.scss'
})
export class PokemonDetailComponent implements OnInit {
  private route = inject(ActivatedRoute); 
  private router = inject(Router);     
  private pokemonService = inject(PokemonService);

  pokemon = signal<any>(null);

  ngOnInit() {
    this.route.params.subscribe(params => {
      const name = params['name'];
      if (name) {
        this.loadPokemon(name);
      }
    });
  }

  loadPokemon(name: string) {
    this.pokemonService.getPokemonByName(name).subscribe({
      next: (data) => this.pokemon.set(data),
      error: () => this.close()
    });
  }

  close() {
    this.router.navigate(['/']);
  }
}