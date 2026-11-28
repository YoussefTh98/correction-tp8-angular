import { Component,computed, inject,output,signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Cours } from '../../modeles/cours';
import { RouterLink } from '@angular/router';
import { Catalogue } from '../../services/catalogue';   
@Component({
  selector: 'app-liste-cours',
  imports: [FormsModule, RouterLink],
  templateUrl: './liste-cours.html',
  styleUrl: './liste-cours.css'
})
export class ListeCours{
  catalogue = inject(Catalogue); 
   recherche = signal(''); 
  categorie = signal('');                  // chaîne vide = toutes 
  tri = signal<'asc' | 'desc'>('asc'); 
  
  coursAffiches = computed(() => { 
    console.log('Recalcul de la liste'); 
    const q = this.recherche().trim().toLowerCase(); 
    const cat = this.categorie(); 
    const liste = this.catalogue 
      .cours() 
      .filter((c) => c.titre.toLowerCase().includes(q)) 
      .filter((c) => !cat || c.categorie === cat) 
      .sort((a, b) => a.titre.localeCompare(b.titre)); 
    return this.tri() === 'desc' ? liste.reverse() : liste; 
});
  coursSelectionne = output<Cours>();
  coursActif = signal<Cours | null>(null);

  selectionner(c: Cours) {
    this.coursActif.set(c);
    this.coursSelectionne.emit(c);
  }
}