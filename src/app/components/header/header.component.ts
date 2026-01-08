import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { Router, RouterModule } from '@angular/router'; 

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule], 
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  searchTerm = signal('');
  private router = inject(Router);

  searchPokemon() {
    const term = this.searchTerm().trim().toLowerCase();
    if (term) {
      this.router.navigate(['/pokemon', term]);
      this.searchTerm.set(''); 
    }
  }
}