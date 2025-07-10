import {Component, EventEmitter, Input, Output} from '@angular/core';
import {NgClass, NgIf} from "@angular/common";
import {NgxPaginationModule} from "ngx-pagination";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {DateTimeTransforme} from "../../../../pipe/date-time-transforme";
import {ToastManagerService} from "../../../../service/toast-manager.service";
import {FournisseurDto} from "../../../../../gs-api/src/models/fournisseur-dto";
import {StockService} from "../../../../../Services/fournisseur.service";
import {AjoutFournisseurComponent} from "../../ajout-fournisseur/ajout-fournisseur.component";

@Component({
  selector: 'app-ligne-fournisseur',
  standalone: true,
  imports: [
    NgIf,
    NgxPaginationModule,
    NgClass
  ],
  templateUrl: './ligne-fournisseur.component.html',
  styleUrl: './ligne-fournisseur.component.scss'
})
export class LigneFournisseurComponent {

  @Input() fournisseurDtos : FournisseurDto[] =[];
  @Output() editEvent = new EventEmitter<string>();

  showDeleteModal = false;
  fournisseurToDelete: FournisseurDto | null = null;

  gridListings = 1;

  constructor(private modalService: NgbModal,
              private fournisseurService: StockService) {
  }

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

  editFournisseur(fournisseur: FournisseurDto): void {
    const modalRef = this.modalService.open(AjoutFournisseurComponent, {size: 'lg', backdrop: 'static', animation: true});
    modalRef.componentInstance.selectedFournisseur = fournisseur;
    modalRef.closed.subscribe((res) => {
      if('success-client' === res) {

      }
    })
  }

  deleteFournisseur(fournisseurDto: FournisseurDto): void {
    this.fournisseurToDelete = fournisseurDto;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (this.fournisseurToDelete?.id) {
      this.fournisseurService.deleteFournisseur(this.fournisseurToDelete.id).subscribe({
        next: () => {
          ToastManagerService.toastSuccess("Fournisseur supprimé avec succès")
          console.log('Fournisseur supprimé avec succès');
          this.editEvent.emit('success-etablissement');
          this.cancelDelete();
        },
        error: (error) => {
          ToastManagerService.toastError('Erreur lors de la suppression');
          ToastManagerService.toastError(error.error.errors);
          console.error('Erreur lors de la suppression:', error);
          this.editEvent.emit(error.error?.message || 'Erreur de suppression');
          this.cancelDelete();
        }
      });
    }
  }

  cancelDelete(): void {
    this.showDeleteModal = false;
    this.fournisseurToDelete = null;
  }

  viewCategorie(fournisseur: FournisseurDto): void {
    console.log('Voir détails:', fournisseur);
  }
}
