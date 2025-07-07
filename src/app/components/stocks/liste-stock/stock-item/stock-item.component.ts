import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {NgIf} from "@angular/common";
import {NgxPaginationModule} from "ngx-pagination";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {DateTimeTransforme} from "../../../../pipe/date-time-transforme";
import {StockageDto} from "../../../../../gs-api/src/models/stockage-dto";
import {StockageService} from "../../../../../Services/stockage.service";
import {pipe} from "rxjs";

@Component({
  selector: 'app-stock-item',
  standalone: true,
  imports: [
    NgIf,
    NgxPaginationModule
  ],
  templateUrl: './stock-item.component.html',
  styleUrl: './stock-item.component.scss'
})
export class StockItemComponent implements OnInit{


  @Input() stockDtos : StockageDto[] =[];
  @Output() editEvent = new EventEmitter<string>();

  showDeleteModal = false;
  gridListings = 1;

  constructor(private modalService: NgbModal,
              private stockService: StockageService) {
  }

  formatDate(dateValue?: string | number[]): string {
    if (!dateValue) return 'N/A';

    // Si c'est un tableau, utilisez votre pipe qui gère déjà l'heure
    if (Array.isArray(dateValue)) {
      const pipe = new DateTimeTransforme();
      return pipe.transform(dateValue);
    }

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

  // editFournisseur(fournisseur: FournisseurDto): void {
  //   const modalRef = this.modalService.open(AjoutFournisseurComponent, {size: 'lg', backdrop: 'static', animation: true});
  //   modalRef.componentInstance.selectedFournisseur = fournisseur;
  //   modalRef.closed.subscribe((res) => {
  //     if('success-client' === res) {
  //
  //     }
  //   })
  // }
  //
  // deleteFournisseur(fournisseurDto: FournisseurDto): void {
  //   this.fournisseurToDelete = fournisseurDto;
  //   this.showDeleteModal = true;
  // }
  //
  // confirmDelete(): void {
  //   if (this.fournisseurToDelete?.id) {
  //     this.stockService.deleteFournisseur(this.fournisseurToDelete.id).subscribe({
  //       next: () => {
  //         ToastManagerService.toastSuccess("Fournisseur supprimé avec succès")
  //         console.log('Fournisseur supprimé avec succès');
  //         this.editEvent.emit('success-etablissement');
  //         this.cancelDelete();
  //       },
  //       error: (error) => {
  //         ToastManagerService.toastError('Erreur lors de la suppression');
  //         ToastManagerService.toastError(error.error.errors);
  //         console.error('Erreur lors de la suppression:', error);
  //         this.editEvent.emit(error.error?.message || 'Erreur de suppression');
  //         this.cancelDelete();
  //       }
  //     });
  //   }
  // }
  //
  // cancelDelete(): void {
  //   this.showDeleteModal = false;
  //   this.fournisseurToDelete = null;
  // }

  viewCategorie(stockage: StockageDto): void {
    console.log('Voir détails:', stockage);
  }

  ngOnInit(): void {
    console.log(this.stockDtos);
  }
}
