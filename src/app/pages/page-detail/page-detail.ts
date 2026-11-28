import { HttpErrorResponse } from '@angular/common/http'; 
import { Component,computed, input ,inject ,signal } from '@angular/core'; 
import { RouterLink } from '@angular/router'; 
import {  Cours } from '../../modeles/cours'; 
import { DetailCours } from '../../composants/detail-cours/detail-cours'; 
import { Catalogue } from '../../services/catalogue';
  
@Component({ 
  selector: 'app-page-detail', 
  imports: [DetailCours, RouterLink], 
  templateUrl: './page-detail.html', 
  styleUrl: './page-detail.css', 
}) 
export class PageDetail {
 
  catalogue = inject(Catalogue);

   id = input.required<string>();  // reçoit le :id de l'URL 
   cours = computed(() => this.catalogue.trouver(Number(this.id())));
   
   
  
}
