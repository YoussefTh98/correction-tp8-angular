import { Component, OnInit, inject } from '@angular/core'; 
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { EnTete } from './composants/en-tete/en-tete';
import { PiedPage } from './composants/pied-page/pied-page';
import { Session } from './services/session';
import { Inscriptions } from './services/inscriptions';
import { Catalogue } from './services/catalogue'; 
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, EnTete, PiedPage],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  session = inject(Session);
  private router = inject(Router);
  private catalogue = inject(Catalogue);
  inscriptions = inject(Inscriptions); 
  deconnecter() { 
  this.session.deconnecter();  
  this.router.navigateByUrl('/'); 
} 
 ngOnInit() { 
    this.catalogue.charger(); 
  } 
}