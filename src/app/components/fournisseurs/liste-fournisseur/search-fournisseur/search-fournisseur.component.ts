import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {FormBuilder, ReactiveFormsModule} from "@angular/forms";
import {FournisseurDto} from "../../../../../gs-api/src/models/fournisseur-dto";
import {ProduitsDto} from "../../../../../gs-api/src/models/produits-dto";
import {ToastManagerService} from "../../../../service/toast-manager.service";
import {ProduitCriteria} from "../../../../../gs-api/src/models/ProduitCriteria";
import {StockService} from "../../../../../Services/fournisseur.service";
import {ProduitService} from "../../../../../Services/produit.service";

@Component({
  selector: 'app-search-fournisseur',
  standalone: true,
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './search-fournisseur.component.html',
  styleUrl: './search-fournisseur.component.scss'
})
export class SearchFournisseurComponent {

  @Output() searchEvent = new EventEmitter();
  @Output() addEvent = new EventEmitter();
  @Input() produitss : ProduitsDto[] = [];

  private readonly fb: FormBuilder = inject(FormBuilder);
  private readonly fournisseurService: StockService = inject(StockService); // Injectez votre service
  private readonly produitService: ProduitService = inject(ProduitService); // Injectez votre service


  searchForm = this.fb.group({
    nom: [],
    email: [],
    limit: ['6'],
    classement: true,
    tel: [],
    status: [],
    nomProduit: []
  });
  produits: ProduitsDto [] = [];
  fournisseurs: FournisseurDto[] = []; // Remplacez par votre type de données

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
        console.error('Erreur lors du chargement des marques:', err);
        ToastManagerService.toastError(err.error?.message);
        ToastManagerService.toastError('Erreur lors du chargement des marques');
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
    // Ajoutez ici toute logique de recherche supplémentaire si nécessaire
  }
}
