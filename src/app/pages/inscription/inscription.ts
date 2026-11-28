import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Session } from '../../services/session';
import { nomComplet } from '../../validators/nom-complet';
import { Catalogue } from '../../services/catalogue';
import { Inscriptions } from '../../services/inscriptions';

@Component({
  selector: 'app-inscription',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './inscription.html',
  styleUrl: './inscription.css',
})
export class Inscription implements OnInit {
  inscriptions = inject(Inscriptions);
  private session = inject(Session);
  private fb = inject(FormBuilder);
  catalogue = inject(Catalogue);

  id = input.required<string>();
  cours = computed(() => this.catalogue.trouver(Number(this.id())));

  confirmation = signal('');
  envoiEnCours = signal(false);
  erreur = signal('');

  form = new FormGroup({
    nom: this.fb.control('', [Validators.required, nomComplet]),
    email: this.fb.control('', [Validators.required, Validators.email]),
    telephone: this.fb.control('', [Validators.pattern(/^[0-9]{8}$/)]),
    niveau: this.fb.control('', [Validators.required]),
    motivation: this.fb.control('', [Validators.required, Validators.minLength(20)]),
    conditions: this.fb.control(false, [Validators.requiredTrue]),
  });

  ngOnInit() {
    // Pré-remplit le nom avec celui de l'utilisateur connecté
    this.form.patchValue({ nom: this.session.nom() });
  }

  envoyer() {
    const cours = this.cours();
    if (this.form.invalid || !cours) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    this.envoiEnCours.set(true);
    this.erreur.set('');

    this.inscriptions.ajouter({
      coursId: cours.id,
      nom: v.nom ?? '',
      email: v.email ?? '',
      niveau: v.niveau ?? '',
      date: new Date().toISOString(),
    }).subscribe({
      next: () => {
        this.confirmation.set(`Merci ${v.nom} ! Votre inscription à « ${cours.titre} » est enregistrée.`);
        this.form.reset();
        this.envoiEnCours.set(false);
      },
      error: () => {
        this.erreur.set("L'inscription a échoué. Réessayez dans un instant.");
        this.envoiEnCours.set(false);
      },
    });
  }

  get nom() { return this.form.controls.nom; }
  get email() { return this.form.controls.email; }
  get telephone() { return this.form.controls.telephone; }
  get niveau() { return this.form.controls.niveau; }
  get motivation() { return this.form.controls.motivation; }
  get conditions() { return this.form.controls.conditions; }
}