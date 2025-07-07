import {Component, EventEmitter, Input, Output} from '@angular/core';
import {NgIf} from "@angular/common";
import {NgxPaginationModule} from "ngx-pagination";
import {ClientDto} from "../../../../../gs-api/src/models/client-dto";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {DateTimeTransforme} from "../../../../pipe/date-time-transforme";
import {AjoutClientComponent} from "../../ajout-client/ajout-client.component";
import {GestionStock1clientService} from "../../../../../gs-api/src/services/gestion-stock-1client.service";
import {ToastManagerService} from "../../../../service/toast-manager.service";

@Component({
  selector: 'app-ligne-client',
  standalone: true,
  imports: [
    NgIf,
    NgxPaginationModule
  ],
  templateUrl: './ligne-client.component.html',
  styleUrl: './ligne-client.component.scss'
})
export class LigneClientComponent {

    @Input() clientDtos : ClientDto[] =[];
    @Output() editEvent = new EventEmitter<string>();

  showDeleteModal = false;
  clientToDelete: ClientDto | null = null;

  gridListings = 1;

  constructor(private modalService: NgbModal,
              private clientService: GestionStock1clientService) {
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

  editClient(client: ClientDto): void {
    const modalRef = this.modalService.open(AjoutClientComponent, {size: 'lg', backdrop: 'static', animation: true});
    modalRef.componentInstance.clientToEdit = client;
    modalRef.closed.subscribe((res) => {
      if('success-client' === res) {

      }
    })
  }

  deleteClient(client: ClientDto): void {
    this.clientToDelete = client;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (this.clientToDelete?.id) {
      this.clientService.deleteClient(this.clientToDelete.id).subscribe({
        next: () => {
          ToastManagerService.toastSuccess("Client supprimé avec succès")
          console.log('Client supprimé avec succès');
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
    this.clientToDelete = null;
  }

  viewCategorie(client: ClientDto): void {
    console.log('Voir détails:', client);
  }


}
