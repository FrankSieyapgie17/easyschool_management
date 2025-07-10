import {Component, EventEmitter, Input, Output} from '@angular/core';
import {NgClass, NgIf} from "@angular/common";
import {NgxPaginationModule} from "ngx-pagination";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {DateTimeTransforme} from "../../../../../pipe/date-time-transforme";
import {ToastManagerService} from "../../../../../service/toast-manager.service";
import {MarqueDto} from "../../../../../../gs-api/src/models/marque-dto";
import {MarqueService} from "../../../../../../Services/marque.service";
import {AddMarqueComponent} from "../add-marque/add-marque.component";

@Component({
  selector: 'app-ligne-marque',
  standalone: true,
  imports: [
    NgIf,
    NgxPaginationModule,
    NgClass
  ],
  templateUrl: './ligne-marque.component.html',
  styleUrl: './ligne-marque.component.scss'
})
export class LigneMarqueComponent {

  @Input() marqueDtos : MarqueDto[] =[];
  @Output() editEvent = new EventEmitter<string>();

  showDeleteModal = false;
  marqueToDelete: MarqueDto | null = null;

  gridListings = 1;

  constructor(private modalService: NgbModal,
              private marqueService: MarqueService) {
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

  editMarque(marque: MarqueDto): void {
    const modalRef = this.modalService.open(AddMarqueComponent, {size: 'lg', backdrop: 'static', animation: true});
    modalRef.componentInstance.marqueToEdit = marque;
    modalRef.closed.subscribe((res) => {
      if('success-marque' === res) {

      }
    })
  }

  deleteMarque(marque: MarqueDto): void {
    this.marqueToDelete = marque;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (this.marqueToDelete?.id) {
      this.marqueService.deleteMarque(this.marqueToDelete.id).subscribe({
        next: () => {
          ToastManagerService.toastSuccess("Marque supprimée avec succès")
          console.log('Marque supprimée avec succès');
          this.editEvent.emit('success-etablissement');
          this.cancelDelete();
        },
        error: (error) => {
          ToastManagerService.toastError('Erreur lors de la suppression')
          console.error('Erreur lors de la suppression:', error);
          this.editEvent.emit(error.error?.message || 'Erreur de suppression');
          this.cancelDelete();
        }
      });
    }
  }

  cancelDelete(): void {
    this.showDeleteModal = false;
    this.marqueToDelete = null;
  }

  viewMarque(marque: MarqueDto): void {
    console.log('Voir détails:', marque);
  }



}
