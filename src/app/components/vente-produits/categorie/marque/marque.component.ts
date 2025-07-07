// marque.component.ts
import {Component, ViewChild} from '@angular/core';
import {AsyncPipe} from "@angular/common";
import {PagetitleComponent} from "../../../../config/pagetitle/pagetitle.component";
import {Observable} from "rxjs";
import {MarqueDto} from "../../../../../gs-api/src/models/marque-dto";
import {GestionStock1marqueService} from "../../../../../gs-api/src/services/gestion-stock-1marque.service";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {FormBuilder} from "@angular/forms";
import {TranslatePipe} from "@ngx-translate/core";
import {MarqueService} from "../../../../../Services/marque.service";
import {AddMarqueComponent} from "./add-marque/add-marque.component";
import {SearchMarqueComponent} from "./search-marque/search-marque.component";
import {RouterLink} from "@angular/router";
import {LigneMarqueComponent} from "./ligne-marque/ligne-marque.component";

@Component({
  selector: 'app-marque',
  standalone: true,
  imports: [
    AsyncPipe,
    PagetitleComponent,
    TranslatePipe,
    TranslatePipe,
    RouterLink,
    LigneMarqueComponent,
    SearchMarqueComponent
  ],
  templateUrl: './marque.component.html',
  styleUrl: './marque.component.scss'
})
export class MarqueComponent {
  @ViewChild('marqueModal') marqueModal!: AddMarqueComponent;

  marques$: Observable<MarqueDto[] | []> | undefined;
  errorMsg = '';

  constructor(
    private marqueService: MarqueService,
    private gestionMarqueService: GestionStock1marqueService,
    private ngbModal: NgbModal,
    private fb: FormBuilder
  ) {}

  // Formulaire de recherche pour les marques
  searchForm = this.fb.group({
    nomMarque: [''],
    actif: [],
    limite: [],
    classement: [true]

  });

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.marques$ = this.findAll();
  }

  findAll(): Observable<MarqueDto[] | []> {
    return this.marqueService.findByCriteria({
      nomMarque: this.searchForm.value.nomMarque,
      limite: this.searchForm.value.limite,
      actif: this.searchForm.value.actif,
      classement: this.searchForm.value.classement,
    });
  }



  /**
   * Ouvre le modal d'ajout/modification d'une marque
   * @param marqueToEdit - Optionnel: marque à modifier
   */
  openModal(): void {
    const modalRef = this.ngbModal.open(AddMarqueComponent, {
      size: 'lg',
      backdrop: 'static',
      animation: true
    });
    modalRef.closed.subscribe((res) => {
      if('success-marque' === res) {
        this.load();
      }
    })
  }

  /*
  if (marqueToEdit) {
      modalRef.componentInstance.marqueToEdit = marqueToEdit;
    }

    modalRef.closed.subscribe((result) => {
      if (result && (result === 'success-marque' || typeof result === 'object')) {
        this.load();
        ToastManagerService.toastSuccess('Opération réalisée avec succès');
      }
    });

    modalRef.dismissed.subscribe((reason) => {
      console.log('Modal fermé:', reason);
    });
   */

  handleSearch(event: any): void {
   this.searchForm = event;
   this.load();
  }

  /**
   * Gère les mises à jour provenant du composant MarqueLigneComponent
   * @param event - Événement de mise à jour
   */
  handleUpdate(event: any): void {
    if(event === 'success') {
      this.load();
    } else {
      this.errorMsg = event;
    }
  }


  btnNewMarque(): void {
    this.openModal();
  }

  clearError(): void {
    this.errorMsg = '';
  }
}
