// categorie-ligne.component.ts
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CategorieDto } from '../../../../../../gs-api/src/models/categorie-dto';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GestionStock1categorieService } from '../../../../../../gs-api/src/services/gestion-stock-1categorie.service';
import { NgxPaginationModule } from 'ngx-pagination';
import {AjoutCategorieComponent} from "../../ajout-categorie/ajout-categorie.component";
import {DateTimeTransforme} from "../../../../../pipe/date-time-transforme";

@Component({
  selector: 'app-categorie-ligne',
  standalone: true,
  imports: [
    NgxPaginationModule
  ],
  templateUrl: './categorie-ligne.component.html',
  styleUrl: './categorie-ligne.component.scss'
})
export class CategorieLigneComponent {

  @Input() categorieDtos: CategorieDto[] = [];
  @Output() updateResult = new EventEmitter<string>();

  showDeleteModal = false;
  categorieToDelete: CategorieDto | null = null;

  gridListings= 1;

  constructor(
    private modalService: NgbModal,
    private categorieService: GestionStock1categorieService
  ) {}

  formatDate(dateValue?: string | number[]): string {
    if (!dateValue) return 'N/A';

    // Si c'est un tableau, utilisez votre pipe qui gère déjà l'heure
    if (Array.isArray(dateValue)) {
      const pipe = new DateTimeTransforme();
      return pipe.transform(dateValue); // Retourne: "jour/mois/année      heure:min:sec"
    }

    // Sinon traiter comme une chaîne
    try {
      const date = new Date(dateValue);
      if (isNaN(date.getTime())) {
        return 'Date invalide';
      }
      return date.toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    } catch {
      return 'Date invalide';
    }
  }

  editCategorie(categorie: CategorieDto): void {
    // À implémenter plus tard avec le modal d'ajout/édition
    const modalRef = this.modalService.open(AjoutCategorieComponent, {size: 'lg', backdrop: 'static', animation: true});
    modalRef.componentInstance.categorieToEdit = categorie;
    modalRef.closed.subscribe((res) => {
      if('success-category' === res) {
      }
    })
  }

  deleteCategorie(categorie: CategorieDto): void {
    this.categorieToDelete = categorie;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (this.categorieToDelete?.id) {
      this.categorieService.deleteCategorie(this.categorieToDelete.id).subscribe({
        next: () => {
          console.log('Catégorie supprimée avec succès');
          this.updateResult.emit('success-etablissement');
          this.cancelDelete();
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
          this.updateResult.emit(error.error?.message || 'Erreur de suppression');
          this.cancelDelete();
        }
      });
    }
  }

  cancelDelete(): void {
    this.showDeleteModal = false;
    this.categorieToDelete = null;
  }

  viewCategorie(categorie: CategorieDto): void {
    console.log('Voir détails:', categorie);
  }
}
