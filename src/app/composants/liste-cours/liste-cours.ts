import { Component, inject, Output, EventEmitter,OnInit,signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FiltreCoursPipe } from '../../pipes/filtre-cours-pipe';
import { TriCoursPipe } from '../../pipes/tri-cours-pipe';
import { UpperCasePipe } from '@angular/common';
import { PlacesRestantesPipe } from '../../pipes/places-restantes-pipe';
import { TronquerPipe } from '../../pipes/tronquer-pipe';
import { Cours } from '../../modeles/cours';
import { RouterLink } from '@angular/router';
import { Catalogue } from '../../services/catalogue';   
@Component({
  selector: 'app-liste-cours',
  imports: [FormsModule, RouterLink, FiltreCoursPipe, TriCoursPipe, UpperCasePipe, PlacesRestantesPipe, TronquerPipe],
  templateUrl: './liste-cours.html',
  styleUrl: './liste-cours.css'
})
export class ListeCours{
  private catalogue = inject(Catalogue); 
  recherche = '';
  tri: 'asc' | 'desc' = 'asc';
  @Output() coursSelectionne = new EventEmitter<Cours>();
  coursActif: Cours | null = null;
  cours = signal<Cours[]>([]); 
  chargement = signal(true); 
  erreur = signal(''); 

   ngOnInit() { 
    this.catalogue.lister().subscribe({ 
      next: (liste: Cours[]) => { 
        this.cours.set(liste); 
        this.chargement.set(false); 
      }, 
      error: () => { 
        this.erreur.set("Impossible de charger les cours. L'API est-elle démarrée ?"); 
        this.chargement.set(false); 
      }, 
    }); 
  } 
  selectionner(c: Cours) {
    this.coursActif = c;
    this.coursSelectionne.emit(c);
  }
}