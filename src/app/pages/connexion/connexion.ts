import { Component, input , inject,signal } from '@angular/core'; 
import { Router } from '@angular/router'; 
import { FormsModule } from '@angular/forms'; 
import { Session } from '../../services/session'; 
import { Inscriptions } from '../../services/inscriptions';
@Component({ 
  selector: 'app-connexion', 
  imports: [FormsModule], 
  templateUrl: './connexion.html', 
  styleUrl: './connexion.css', 
}) 
export class Connexion { 
  private session = inject(Session); 
  private router = inject(Router); 
  private inscriptions = inject(Inscriptions); 
 retour = input('');          // reçoit ?retour=... de l'URL 
  nom = signal('');
  
  seConnecter() { 
    this.session.connecter(this.nom()); 
    this.router.navigateByUrl(this.retour() || '/mes-inscriptions'); 
  }
}

