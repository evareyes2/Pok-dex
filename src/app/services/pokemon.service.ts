import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin, map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private http = inject(HttpClient);
  private apiUrl = 'https://pokeapi.co/api/v2/pokemon';

  getPokemonByName(name: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${name}`);
  }

  get30RandomPokemons(): Observable<any[]> {
    const requests: Observable<any>[] = [];

    for (let i = 0; i < 30; i++) {
      const randomId = Math.floor(Math.random() * 1010) + 1;
      requests.push(this.http.get(`${this.apiUrl}/${randomId}`));
    }

    return forkJoin(requests);
  }
}