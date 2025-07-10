import {Component, EventEmitter, Input, Output} from '@angular/core';
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {DateTimeTransforme} from "../../../../pipe/date-time-transforme";
import {ToastManagerService} from "../../../../service/toast-manager.service";
import {EmployeDto} from "../../../../../gs-api/src/models/employe-dto";
import {CreateEmployeComponent} from "../create-employe/create-employe.component";
import {RhService} from "../../../../../Services/rh.service";
import {NgIf} from "@angular/common";
import {NgxPaginationModule} from "ngx-pagination";

@Component({
  selector: 'app-employe-item',
  standalone: true,
  imports: [
    NgIf,
    NgxPaginationModule
  ],
  templateUrl: './employe-item.component.html',
  styleUrl: './employe-item.component.scss'
})
export class EmployeItemComponent {

  @Input() employeDtos : EmployeDto[] =[];
  @Output() editEvent = new EventEmitter<string>();

  showDeleteModal = false;
  employeToDelete: EmployeDto | null = null;

  gridListings = 1;

  constructor(private modalService: NgbModal,
              private rhService: RhService ) {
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

  editEmploye(employeDto: EmployeDto): void {
    const modalRef = this.modalService.open(CreateEmployeComponent, {size: 'lg', backdrop: 'static', animation: true});
    modalRef.componentInstance.employeToEdit = employeDto;
    modalRef.closed.subscribe((res) => {
      if('success-employe' === res) {

      }
    })
  }

  deleteEmploye(employeDto: EmployeDto): void {
    this.employeToDelete = employeDto;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (this.employeToDelete?.id) {
      this.rhService.deleteEmploye(this.employeToDelete.id).subscribe({
        next: () => {
          ToastManagerService.toastSuccess("Employé supprimé avec succès")
          console.log('employé supprimé avec succès');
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
    this.employeToDelete = null;
  }

  viewCategorie(employe: EmployeDto): void {
    console.log('Voir détails:', employe);
  }
}
