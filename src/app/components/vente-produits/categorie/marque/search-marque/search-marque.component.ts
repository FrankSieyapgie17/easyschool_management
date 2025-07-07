// search-marque.component.ts
import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from "@angular/forms";
import { GestionStock1marqueService } from "../../../../../../gs-api/src/services/gestion-stock-1marque.service";

import { MarqueDto } from "../../../../../../gs-api/src/models/marque-dto";
import { TranslatePipe } from "@ngx-translate/core";
import {MarqueService} from "../../../../../../Services/marque.service";

@Component({
  selector: 'app-search-marque',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    TranslatePipe
  ],
  templateUrl: './search-marque.component.html',
  styleUrl: './search-marque.component.scss'
})
export class SearchMarqueComponent {

  // Événements émis vers le composant parent
  @Output() searchEvent = new EventEmitter();

  private readonly fb: FormBuilder = inject(FormBuilder);

  searchForm = this.fb.group({
    nomMarque: [''],
    actif: [null],
    limite: [],
    classement: [true]

  });

  marques: MarqueDto[] = [];

  // État de chargement pour améliorer l'expérience utilisateur
  errorMessage = '';

  ngOnInit(): void {

  }

  /**
   * Déclenche une recherche avec les critères actuels du formulaire
   * Cette méthode émet l'événement de recherche vers le composant parent
   */
  refresh(): void {
    this.searchEvent.emit(this.searchForm);
  }

  /**
   * Réinitialise le formulaire de recherche
   * Remet tous les champs à leur valeur initiale et relance une recherche complète
   */
  resetSearch(): void {
    this.searchForm.reset({
      limite: '',
      classement:true,
      nomMarque: '',
      actif: true
    });
  }

  onNomMarqueChange(): void {
    const nomMarque = this.searchForm.get('nomMarque')?.value;

    // Si le nom fait au moins 2 caractères, on peut déclencher une recherche automatique
    if (nomMarque && nomMarque.length >= 2) {
      // this.search();
    }
  }


  /**
   * Vérifie si le formulaire contient des critères de recherche
   * @returns true si au moins un critère est renseigné
   */
  get hasSearchCriteria(): boolean {
    const values = this.searchForm.value;
    return !!(values.nomMarque || values.classement  || values.actif !== null);
  }

  get totalMarques(): number {
    return this.marques.length;
  }
}
