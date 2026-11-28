import { Component, input } from '@angular/core';
import { Cours } from '../../modeles/cours';

@Component({
  selector: 'app-detail-cours',
  imports: [],
  templateUrl: './detail-cours.html',
  styleUrl: './detail-cours.css',
})
export class DetailCours {
  cours = input<Cours | null>(null);    // remplace @Input() cours  
}