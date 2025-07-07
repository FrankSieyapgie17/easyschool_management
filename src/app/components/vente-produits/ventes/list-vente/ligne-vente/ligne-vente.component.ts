import {Component, EventEmitter, Input, Output} from '@angular/core';
import {NgxPaginationModule} from "ngx-pagination";
import {CategorieDto} from "../../../../../../gs-api/src/models/categorie-dto";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {DateTimeTransforme} from "../../../../../pipe/date-time-transforme";
import {AjoutCategorieComponent} from "../../../categorie/ajout-categorie/ajout-categorie.component";
import {VenteDto} from "../../../../../../gs-api/src/models/vente-dto";
import {NgClass} from "@angular/common";
import {VenteService} from "../../../../../../Services/vente.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-ligne-vente',
  standalone: true,
  imports: [
    NgxPaginationModule,
    NgClass
  ],
  templateUrl: './ligne-vente.component.html',
  styleUrl: './ligne-vente.component.scss'
})
export class LigneVenteComponent {

  @Input() venteDtos: VenteDto[] = [];
  @Output() updateResult = new EventEmitter<string>();

  showDeleteModal = false;
  gridListings= 1;

  constructor(
    private modalService: NgbModal,
    private router: Router,
    private venteService: VenteService
  ) {}

  formatDate(dateValue?: string | number[]): string {
    if (!dateValue) return 'N/A';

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

  editCategorie(categorie: CategorieDto): void {
    // À implémenter plus tard avec le modal d'ajout/édition
    const modalRef = this.modalService.open(AjoutCategorieComponent, {size: 'lg', backdrop: 'static', animation: true});
    modalRef.componentInstance.categorieToEdit = categorie;
    modalRef.closed.subscribe((res) => {
      if('success-category' === res) {
      }
    })
  }



  viewCategorie(categorie: CategorieDto): void {
    console.log('Voir détails:', categorie);
  }

  updateVente(venteDto: VenteDto): void {
    if (venteDto.id) {
      this.router.navigate(['../vente/edit_vente', venteDto.id]).catch(err => {
        console.error('Erreur de navigation :', err);
      });
    }
  }
}
