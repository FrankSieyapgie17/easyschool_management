import {Component, OnInit, ViewChild} from '@angular/core';
import {ProduitsDto} from "../../../../../gs-api/src/models/produits-dto";
import {GestionStock1produitService} from "../../../../../gs-api/src/services/gestion-stock-1produit.service";
import {AsyncPipe} from "@angular/common";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {FormBuilder, FormsModule} from "@angular/forms";
import {Router, RouterLink} from "@angular/router";
import {SearchProduitComponent} from "../search-produit/search-produit.component";
import {PagetitleComponent} from "../../../../config/pagetitle/pagetitle.component";
import {TranslatePipe} from "@ngx-translate/core";
import {ProduitService} from "../../../../../Services/produit.service";
import {AjoutProduitComponent} from "../ajout-produit/ajout-produit.component";
import {Observable} from "rxjs";
import {MarqueDto} from "../../../../../gs-api/src/models/marque-dto";
import {CategorieDto} from "../../../../../gs-api/src/models/categorie-dto";
import {ToastManagerService} from "../../../../service/toast-manager.service";
import {CategorieService} from "../../../../../Services/categorie.service";
import {MarqueService} from "../../../../../Services/marque.service";
import {ProduitLigneComponent} from "./produit-ligne/produit-ligne.component";
import {ReceptionComponent} from "../../../fournisseurs/reception/reception.component";

@Component({
  selector: 'app-list-produits',
  standalone: true,
  imports: [
    FormsModule,
    SearchProduitComponent,
    PagetitleComponent,
    TranslatePipe,
    AsyncPipe,
    RouterLink,
    ProduitLigneComponent
  ],
  templateUrl: './list-produits.component.html',
  styleUrl: './list-produits.component.scss'
})
export class ListProduitsComponent implements OnInit {
  @ViewChild('produitsModal') produitsModal!: AjoutProduitComponent;

  produits$: Observable<ProduitsDto[] | []> | undefined;

  produitsList: Array<ProduitsDto> = [];
  filteredProduits: ProduitsDto[] = [];
  categories: CategorieDto[] = [];
  marques: MarqueDto[] = [];
  errorMsg: string = '';
  successMessage: string = '';


  // Pagination
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalItems: number = 0;

  constructor(
    private produitService: GestionStock1produitService,
    private modalService: NgbModal,
    private router: Router,
    private fb: FormBuilder,
    private serviceProduit: ProduitService,
    private categorieService: CategorieService,
    private marqueService: MarqueService
  ) {}

  ngOnInit(): void {
    this.load();
    this.loadCategories();
    this.loadMarques();
  }

  searchForm = this.fb.group({
    nom: [''],
    code: [''],
    categorieNom: [],
    marqueNom: [],
    statut: [],
    classement: [true],
    limite: [],
  });

  openAddModal(): void {
    const modalRef = this.modalService.open(AjoutProduitComponent, {size: 'lg', backdrop: 'static', animation: true});
    modalRef.closed.subscribe((res) => {
      if('success-produit' === res) {
        this.load();
      }
    })
  }

  loadCategories(): void {
    this.categorieService.getAllCategories().subscribe({
      next: (categories) => this.categories = categories,
      error: (err) => {
        ToastManagerService.toastError("Erreur lors du chargement des catégories")
        console.error('Erreur lors du chargement des catégories:', err)
      }
    });
  }

  loadMarques(): void {
    this.marqueService.getAllMarque().subscribe({
      next: (marques) => this.marques = marques || [],
      error: (err) => {
        ToastManagerService.toastError("Erreur lors du chargement des marques");
        console.error('Erreur lors du chargement des marques:', err);
      }
    });
  }

  load(): void {
    this.produits$ = this.findAll();
  }

  findAll(): Observable<ProduitsDto[] | []> {
    return this.serviceProduit.findByCriteria({
      nom: this.searchForm.value.nom,
      code: this.searchForm.value.code,
      limite: this.searchForm.value.limite,
      categorie: this.searchForm.value.categorieNom,
      marque: this.searchForm.value.marqueNom,
      classement: this.searchForm.value.classement,
      actif: this.searchForm.value.statut


    })
  }

  handleSearch(event: any) {
    this.searchForm = event;
    this.load();
  }

  handleUpdate(event: any) : void {
    if(event === 'success') {
      this.load();
    } else {
        this.errorMsg = event;
    }
  }

  onResetSearch(): void {
    this.currentPage = 1;
  }

  onDelete(produit: ProduitsDto): void {
    if (!produit.id) return;

    if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      this.serviceProduit.deleteProduit(produit.id).subscribe({
        next: () => {
          this.successMessage = 'Produit supprimé avec succès';
          ToastManagerService.toastSuccess(this.successMessage);
          this.load();
        },
        error: (err) => {
          console.error('Erreur lors de la suppression:', err);
          this.errorMsg = 'Erreur lors de la suppression du produit';
          ToastManagerService.toastError(this.errorMsg);
        }
      });
    }
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  }

  getStatusBadgeClass(actif: boolean): string {
    return actif ? 'badge bg-success' : 'badge bg-danger';
  }

  getStatusText(actif: boolean): string {
    return actif ? 'Disponible' : 'Indisponible';
  }

  onPageChange(page: number): void {
    this.currentPage = page;
  }

  getPaginatedData(): ProduitsDto[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.filteredProduits.slice(startIndex, endIndex);
  }

  getTotalPages(): number {
    return Math.ceil(this.totalItems / this.itemsPerPage);
  }


  openReceptionModal() {
    const modalRef = this.modalService.open(ReceptionComponent, {size: 'lg', backdrop: 'static', animation: true});
    modalRef.closed.subscribe((res) => {
      if('success-recection' === res) {
        this.load();
      }
    })
  }
}
