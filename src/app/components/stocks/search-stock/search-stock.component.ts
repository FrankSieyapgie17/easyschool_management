import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {FormBuilder, FormsModule, ReactiveFormsModule} from "@angular/forms";
import {ProduitsDto} from "../../../../gs-api/src/models/produits-dto";
import {ProduitService} from "../../../../Services/produit.service";
import {ToastManagerService} from "../../../service/toast-manager.service";
import {ProduitCriteria} from "../../../../gs-api/src/models/ProduitCriteria";
import {TranslatePipe} from "@ngx-translate/core";
import {StockageDto} from "../../../../gs-api/src/models/stockage-dto";
import {StockageService} from "../../../../Services/stockage.service";

@Component({
  selector: 'app-search-stock',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    TranslatePipe
  ],
  templateUrl: './search-stock.component.html',
  styleUrl: './search-stock.component.scss'
})
export class SearchStockComponent {


  @Output() searchEvent = new EventEmitter();
  @Output() addEvent = new EventEmitter();
  @Input() produitss : ProduitsDto[] = [];

  private readonly fb: FormBuilder = inject(FormBuilder);
  private readonly stockService: StockageService = inject(StockageService); // Injectez votre service
  private readonly produitService: ProduitService = inject(ProduitService); // Injectez votre service


  searchForm = this.fb.group({
    quantite: [],
    limite: [],
    classement: true,
    type: [],
    source: [],
    produit: ['']
  });
  produits: ProduitsDto [] = [];
  stockDto: StockageDto[] = [];

  ngOnInit(): void {
    this.loadProduits();
  }

  loadProduits(): void {
    this.produitService.findByCriteria(this.searchProduitForm()).subscribe({
      next: (data) => {
        this.produits = data;
        console.log('Produits chargées:', this.produits);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des produits:', err);
        ToastManagerService.toastError(err.error?.message);
        ToastManagerService.toastError('Erreur lors du chargement des produits');
      }
    })
  }

  searchProduitForm(): ProduitCriteria {
    return {
      nom: '',
      classement: true,
      actif: true,
      code: ''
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

  onReset(): void {
    this.searchForm.reset(
      {
        quantite: null,
        produit: '',
        source: '',
        type: '',
        classement: true,
        limite: '',

      }
    );
  }
}
