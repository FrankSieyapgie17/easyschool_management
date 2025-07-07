import {Component} from '@angular/core';
import {PagetitleComponent} from "../../../config/pagetitle/pagetitle.component";
import {TranslatePipe} from "@ngx-translate/core";
import {Router} from "@angular/router";
import {FormBuilder} from "@angular/forms";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {SearchStockComponent} from "../search-stock/search-stock.component";
import {StockItemComponent} from "./stock-item/stock-item.component";
import {StockageDto} from "../../../../gs-api/src/models/stockage-dto";
import {StockageService} from "../../../../Services/stockage.service";
import {SourceStock, TypeStock} from "../../../../gs-api/src/models/stock-criteria";
import {ProduitsDto} from "../../../../gs-api/src/models/produits-dto";
import {ProduitCriteria} from "../../../../gs-api/src/models/ProduitCriteria";
import {ProduitService} from "../../../../Services/produit.service";

@Component({
  selector: 'app-liste-stock',
  standalone: true,
  imports: [
    PagetitleComponent,
    TranslatePipe,
    SearchStockComponent,
    StockItemComponent
  ],
  templateUrl: './liste-stock.component.html',
  styleUrl: './liste-stock.component.scss'
})
export class ListeStockComponent {
  stock$: StockageDto[] = [];
  produit: ProduitsDto[] = [];

  errorMsg = '';

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private stockService: StockageService,
    private produitService: ProduitService,
    private ngbModal: NgbModal
  ) {}

  searchForm= this.fb.group({
    source: [],
    type: [],
    quantite: [],
    produit: [],
    limite: [],
    classement: [true],
  });


  ngOnInit(): void {
    this.findAllStock();
    this.findAllProduits();
  }



  // openAddModal(): void {
  //   const modalRef = this.ngbModal.open(AjoutFournisseurComponent, {size: 'lg', backdrop: 'static', animation: true});
  //   modalRef.closed.subscribe((res) => {
  //     if('success-fournisseur' === res) {
  //       this.findAllStock();
  //     }
  //   })
  // }



  findAllStock() {
    return this.stockService.findByCriteria({
      source: this.searchForm.value.source as SourceStock,
      type: this.searchForm.value.type as TypeStock,
      produit: this.searchForm.value.produit,
      classement: this.searchForm.value.classement,
      quantite: this.searchForm.value.quantite,
      limite:  this.searchForm.value.limite,
    }).subscribe({
      next: (response) => {
        console.log(response)
        this.stock$ = response
      }
    });
  }

  searchProductForm(): ProduitCriteria {
    return {
      nom: '',
      actif: true,
      classement: true
    }
  }

  findAllProduits(): void {
    this.produitService.findByCriteria(this.searchProductForm()).subscribe({
      next: (produit) => this.produit = produit,
      error: (err) => console.error('Erreur lors du chargement des produits', err)
    });
  }

  handleSearch(event: any): void {
    this.searchForm = event;
    this.findAllStock();
  }

  handleUpdate(event: any): void {
    if(event === 'success') {
      this.findAllStock();
    } else {
      this.errorMsg = event;
    }
  }
}
