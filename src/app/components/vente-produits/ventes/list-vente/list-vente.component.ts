import {Component, ViewChild} from '@angular/core';
import {TranslatePipe} from "@ngx-translate/core";
import {PagetitleComponent} from "../../../../config/pagetitle/pagetitle.component";
import {VenteProduitComponent} from "../vente-produit/vente-produit.component";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {ClientService} from "../../../../../Services/client.service";
import {FormBuilder} from "@angular/forms";
import {VenteDto} from "../../../../../gs-api/src/models/vente-dto";
import {Observable} from "rxjs";
import {ClientDto} from "../../../../../gs-api/src/models/client-dto";
import {VenteService} from "../../../../../Services/vente.service";
import {ToastManagerService} from "../../../../service/toast-manager.service";
import {ProduitService} from "../../../../../Services/produit.service";
import {ProduitsDto} from "../../../../../gs-api/src/models/produits-dto";
import {StatutVente, VenteCriteria} from "../../../../../gs-api/src/models/vente-criteria";
import {SearchVenteComponent} from "../search-vente/search-vente.component";
import {AsyncPipe} from "@angular/common";
import {LigneVenteComponent} from "./ligne-vente/ligne-vente.component";
import {ProduitCriteria} from "../../../../../gs-api/src/models/ProduitCriteria";
import {ClientCriteria} from "../../../../../gs-api/src/models/ClientCriteria";
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-list-vente',
  standalone: true,
  imports: [
    TranslatePipe,
    PagetitleComponent,
    SearchVenteComponent,
    AsyncPipe,
    LigneVenteComponent,
    RouterLink
  ],
  templateUrl: './list-vente.component.html',
  styleUrl: './list-vente.component.scss'
})
export class ListVenteComponent {
  @ViewChild('venteModal') venteModal!: VenteProduitComponent;
  vente$: Observable<VenteDto[] | []> | undefined;
  errorMsg = '';

  client: ClientDto[] = [];
  produits$: ProduitsDto[] = [];
  criteria : VenteCriteria = {}

  constructor(
    private fb: FormBuilder,
    private clientService: ClientService,
    private venteService: VenteService,
    private produitService: ProduitService,
    private ngbModal: NgbModal
  ) {}

  searchForm = this.fb.group({
    produitNom: [],
    dateVente: [],
    clientNom: [],
    status: [''],
    limite: [20],
    totalVente: [],
    classement: [true]
  });


  ngOnInit(): void {
    this.findAllClient();
    this.findAllProduit();
    this.load();
  }

  openAddModal(): void {
    const modalRef = this.ngbModal.open(VenteProduitComponent, {size: 'lg', backdrop: 'static', animation: true});
    modalRef.closed.subscribe((res) => {
      if('success-vente' === res) {
        this.load();
      }
    })
  }

  load(): void {
    this.vente$ = this.findAll();
  }

  findAll(): Observable<VenteDto[] | []> {
    return this.venteService.findByCriteria(this.venteCriteria());
  }

  venteCriteria() : VenteCriteria {
    return {
      ...this.criteria,
      // idProd: this.searchForm.value.produitNom,
      // idClient: this.searchForm.value.clientNom,
      classement: this.searchForm.value.classement,
      // totalVente: this.searchForm.value.totalVente,
      // dateVente: this.searchForm.value.dateVente,
      // statut: this.searchForm.value.status as StatutVente,
      limite:  this.searchForm.value.limite,
    }
  }


  findAllClient(){
    return this.clientService.findByCriteria(this.findClientForm()).subscribe({
      next: (clients) => this.client = clients,
      error: (err) => {
        ToastManagerService.toastError("Erreur lors du chargement des clients");
        ToastManagerService.toastError(err.error?.errors);
        console.error('Erreur lors du chargement des clients:', err);
      }
    })
  };

  findClientForm(): ClientCriteria {
    return {
      nom: '',
      numTel: '',
      classement: true
    }
  }

  findProduitForm(): ProduitCriteria {
    return {
      nom: '',
      classement: true,
      code: '',
      actif: true,
    }
  }

  findAllProduit() {
    return this.produitService.findByCriteria(this.findProduitForm()).subscribe({
      next: (produits) => this.produits$ = produits,
      error: (err) => {
        ToastManagerService.toastError("Erreur lors du chargement des produits");
        console.error('Erreur lors du chargement des produits:', err);
      }
    })
  }


  handleSearch(event: any): void {
    this.searchForm = event;
    this.load();
  }

  handleUpdate(event: any): void {
    if(event === 'success') {
      this.load();
    } else {
      this.errorMsg = event;
    }
  }

}
