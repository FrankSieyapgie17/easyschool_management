import {Component, EventEmitter, Input, Output} from '@angular/core';
import {TranslatePipe} from "@ngx-translate/core";
import {FormBuilder, FormsModule, ReactiveFormsModule} from "@angular/forms";
import {NgSelectModule} from "@ng-select/ng-select";
import {CategorieDto} from "../../../../../gs-api/src/models/categorie-dto";
import {GestionStock1categorieService} from "../../../../../gs-api/src/services/gestion-stock-1categorie.service";
import {MarqueDto} from "../../../../../gs-api/src/models/marque-dto";
import {ProduitService} from "../../../../../Services/produit.service";
import {ProduitsDto} from "../../../../../gs-api/src/models/produits-dto";
import {MarqueService} from "../../../../../Services/marque.service";
import {MarqueCriteria} from "../../../../../gs-api/src/models/MarqueCriteria";
import {ToastManagerService} from "../../../../service/toast-manager.service";

@Component({
  selector: 'app-search-produit',
  standalone: true,
  imports: [
    TranslatePipe,
    ReactiveFormsModule,
    NgSelectModule,
    FormsModule
  ],
  templateUrl: './search-produit.component.html',
  styleUrl: './search-produit.component.scss'
})
export class SearchProduitComponent {
  @Input() categories: CategorieDto[] = [];
  @Input() marques: MarqueDto[] = [];
  @Output() searchEvent = new EventEmitter();

  listCategorie: CategorieDto[] = [];
  listMarques: MarqueDto[] = [];

  produits: ProduitsDto[] = [];

  constructor(
    private fb: FormBuilder,
    private categorieService: GestionStock1categorieService,
    private marqueService: MarqueService,
    private serviceProduit: ProduitService
  ) {}

  searchForm = this.fb.group({
    nom: [''],
    code: [''],
    categorieNom: [''],
    marqueNom: [''],
    statut: [],
    classement: [true],
    limite: ['20'],

  });

  ngOnInit(): void {
    this.loadCategories();
    this.loadMarques();
  }

  loadCategories(): void {
    this.categorieService.findAllCategorie().subscribe({
      next: (categories) => this.listCategorie = categories,
      error: (err) => {
        ToastManagerService.toastError(err.error?.errors);
        ToastManagerService.toastError("Erreur lors du chargement des catégories");
        console.error('Erreur lors du chargement des catégories', err);

      }
    });
  }

  loadMarques(): void {
     this.marqueService.findByCriteria(this.formMarqueSearch()).subscribe({
      next: (marques) => this.listMarques = marques,
    error: (err) => console.error('Erreur lors du chargement des marques', err)
    });
  }

  formMarqueSearch(): MarqueCriteria {
    return {
      nomMarque: '',
      actif: true,
      classement: true
}
}

  refresh(): void {
    this.searchEvent.emit(this.searchForm)
}

  onReset(): void {
    this.searchForm.reset(
      {
        nom: '',
        code: '',
        categorieNom: '',
        marqueNom: '',
        statut: true,
        classement: true,
        limite: '',

      }
    );
  }
}
