import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {FormBuilder, ReactiveFormsModule} from "@angular/forms";
import {VenteDto} from "../../../../../gs-api/src/models/vente-dto";
import {LigneVenteDto} from "../../../../../gs-api/src/models/ligne-vente-dto";
import {ClientDto} from "../../../../../gs-api/src/models/client-dto";
import {TranslatePipe} from "@ngx-translate/core";
import {ActivatedRoute} from "@angular/router";
import {VenteService} from "../../../../../Services/vente.service";
import {ProduitsDto} from "../../../../../gs-api/src/models/produits-dto";
import {ProduitService} from "../../../../../Services/produit.service";
import {ClientService} from "../../../../../Services/client.service";
import {ProduitCriteria} from "../../../../../gs-api/src/models/ProduitCriteria";
import {ClientCriteria} from "../../../../../gs-api/src/models/ClientCriteria";

@Component({
  selector: 'app-search-vente',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    TranslatePipe
  ],
  templateUrl: './search-vente.component.html',
  styleUrl: './search-vente.component.scss'
})
export class SearchVenteComponent {
  @Input() clientDto: ClientDto[] = [];
  @Input() produitDto: ProduitsDto[] = [];
  @Output() searchEvent = new EventEmitter();
  @Output() addEvent = new EventEmitter();

  private readonly fb: FormBuilder = inject(FormBuilder);
  private readonly serviceVente: VenteService = inject(VenteService);
  private readonly produitService: ProduitService = inject(ProduitService);
  private readonly clientService: ClientService = inject(ClientService);

  constructor(private activatedRoute: ActivatedRoute) {
  }

  searchForm = this.fb.group({
    produitNom: [],
    dateVente: [''],
    clientNom: [''],
    status: [''],
    limite: [10],
    totalVente: [],
    classement: [true]
  });

  listeVente: LigneVenteDto [] = [];
  listeProduits: ProduitsDto[] = [];
  vente: VenteDto = {};
  clients: Array<ClientDto> = [];
  produits: Array<ProduitsDto> = [];
  ventes: VenteDto[] = []; // Remplacez par votre type de données

  ngOnInit(): void {
    this.findALlClient();
    this.findAllProduits();
  }


  findAllLigneVentes() {
    return this.serviceVente.getLignesVente(this.activatedRoute.snapshot.params['id']).subscribe({
      next: (data) => {
        this.listeVente = data;
      }
    })
  }

  findALlClient() {
    return this.clientService.findByCriteria(this.searchClientForm()).subscribe({
      next: (data) => {
        this.clients = data;
      }
    })
   }

   searchClientForm(): ClientCriteria {
    return  {
      nom: '',
      numTel: '',
      classement: true,
      email: ''
    }
   }

  findAllProduits() {
    return this.produitService.findByCriteria(this.searchProduitForm()).subscribe({
      next: (data) => {
        this.produits = data;
      }
    })
  }

  searchProduitForm(): ProduitCriteria {
    return {
      nom: '',
      classement: true,
      actif: true
    }
  }


  refresh(): void {
    this.searchEvent.emit(this.searchForm);
  }

  openAddModal(): void {
    this.addEvent.emit();
  }

  search(): void {
    this.refresh();
  }
}
