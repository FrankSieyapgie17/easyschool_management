import {Component, EventEmitter, Input, Output} from '@angular/core';
import {ProduitsDto} from "../../../../../../gs-api/src/models/produits-dto";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {ToastManagerService} from "../../../../../service/toast-manager.service";
import {AjoutProduitComponent} from "../../ajout-produit/ajout-produit.component";
import {TranslatePipe} from "@ngx-translate/core";
import {NgxPaginationModule} from "ngx-pagination";
import {DateTimeTransforme} from "../../../../../pipe/date-time-transforme";
import {ProduitService} from "../../../../../../Services/produit.service";
import {NgClass} from "@angular/common";

@Component({
  selector: 'app-produit-ligne',
  standalone: true,
  imports: [
    TranslatePipe,
    NgxPaginationModule,
    NgClass
  ],
  templateUrl: './produit-ligne.component.html',
  styleUrl: './produit-ligne.component.scss'
})
export class ProduitLigneComponent {

  @Input() articleDtos: ProduitsDto[] = [];
  @Output() searchCategoryEvent = new EventEmitter();
  @Output() editEvent = new EventEmitter<string>();


  errorsMsg: Array<string> = [];
  showDeleteModal = false;
  produitToDelete: ProduitsDto | null = null;
  produit: ProduitsDto = {};

  gridListings = 1;
  isSaving = false;

  constructor(
    private modalService: NgbModal,
    private produitService: ProduitService) { }

  formatDate(dateValue?: string | number[]): string {
    if (!dateValue) return 'N/A';

    // Si c'est un tableau, utilisez votre pipe qui gère déjà l'heure
    if (Array.isArray(dateValue)) {
      const pipe = new DateTimeTransforme();
      return pipe.transform(dateValue);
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

  updateModal(articleDto: ProduitsDto): void {
    const modalRef = this.modalService.open(AjoutProduitComponent, {size: 'lg',  backdrop: 'static', animation: true});
    modalRef.componentInstance.selectedProduct = articleDto;
    modalRef.closed.subscribe((res) => {
      if('success-produit' === res) {
        this.editEvent.emit('success');
      }
    });
  }

  deleteProduit(produit: ProduitsDto): void {
    this.produitToDelete = produit;
    this.showDeleteModal = true;
  }

  changeStatus(type:ProduitsDto):void {
    this.isSaving = true;
    this.produitService.createProduit(type).subscribe({
      next: (res: any) => {
        ToastManagerService.toastSuccess(res.message);
        this.isSaving = false;
        window.location.reload();
      },
      error: (err) => {
        this.isSaving = false;
        this.errorsMsg = err.error?.errors;
        ToastManagerService.toastError(err.error.message);
      }
    })
  }

  confirmDelete(): void {
    if (this.produitToDelete?.id) {
      this.produitService.deleteProduit(this.produitToDelete.id).subscribe({
        next: () => {
          ToastManagerService.toastSuccess("Produit supprimé avec succès")
          console.log('Produit supprimé avec succès');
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

  createForm(type:ProduitsDto): ProduitsDto {
    return {
      ...type,
      actif: !type.actif
    }
  }

  cancelDelete(): void {
    this.showDeleteModal = false;
    this.produitToDelete = null;
  }

  viewProduit(produitDto: ProduitsDto): void {
    console.log('voir détail: ', produitDto)
  }

}
