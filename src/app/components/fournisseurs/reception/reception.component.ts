import {Component} from '@angular/core';
import {FormArray, FormBuilder, FormGroup, ReactiveFormsModule} from "@angular/forms";
import {FournisseurDto} from "../../../../gs-api/src/models/fournisseur-dto";
import {ProduitsDto} from "../../../../gs-api/src/models/produits-dto";
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {ReceptionDto} from "../../../../gs-api/src/models/reception-dto";
import {DecimalPipe} from "@angular/common";
import {ToastManagerService} from "../../../service/toast-manager.service";
import {ProduitCriteria} from "../../../../gs-api/src/models/ProduitCriteria";
import {StockService} from "../../../../Services/fournisseur.service";
import {ProduitService} from "../../../../Services/produit.service";
import {FournisseurCriteria} from "../../../../gs-api/src/models/FournisseurCriteria";

@Component({
  selector: 'app-reception',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    DecimalPipe
  ],
  templateUrl: './reception.component.html',
  styleUrl: './reception.component.scss'
})
export class ReceptionComponent {

  receptionForm!: FormGroup;
  fournisseurs: FournisseurDto[] = [];
  produitsDisponibles: ProduitsDto[] = [];

  constructor(
    private fb: FormBuilder,
    private modal: NgbActiveModal,
    private activeModal: NgbActiveModal,
    private fournisseurService: StockService,
    private produitService: ProduitService
  ) {}

  ngOnInit(): void {
    this.receptionForm = this.fb.group({
      fournisseur: [null],
      produits: this.fb.array([])
    });

    // Charger les fournisseurs et produits ici (API ou service)
    this.addProduit(); // Ligne initiale
  }

  private loadClients(): void {
    this.fournisseurService.findByCriteria(this.searchFournisseurForm()).subscribe({
      next: (fournisseur) => {
        this.fournisseurs = fournisseur;
      },
      error: (err) => {
        ToastManagerService.toastError('Erreur lors du chargement des clients');
        console.error('Erreur lors du chargement des clients', err);
      }
    });
  }

  searchFournisseurForm(): FournisseurCriteria {
    return {
      nomFour: '',
      classement: true,
      numTel: '',
      email: '',
      actif: true
    }
  }

  private loadProduits(): void {
    this.produitService.findByCriteria(this.searchProduitForm()).subscribe({
      next: (produits) => {
        this.produitsDisponibles = produits;
      },
      error: (err) => {
        ToastManagerService.toastError('Erreur lors du chargement des produits');
        console.error('Erreur lors du chargement des produits', err);
      }
    });
  }

  searchProduitForm(): ProduitCriteria {
    return {
      nom: '',
      classement: true,
      actif: true,
      code: ''
    }
  }

  get produits(): FormArray {
    return this.receptionForm.get('produits') as FormArray;
  }

  addProduit() {
    const produitForm = this.fb.group({
      produits: [null],
      quantite: [1],
      prixUnitaire: [0]
    });
    this.produits.push(produitForm);
  }

  removeProduit(index: number) {
    this.produits.removeAt(index);
  }

  onProduitChange(index: number) {
    const produitCtrl = this.produits.at(index);
    const produit: ProduitsDto = produitCtrl.get('produits')?.value;

    if (produit && produit.prixAchat) {
      produitCtrl.patchValue({ prixUnitaire: produit.prixAchat });
      this.updateTotal(index);
    }
  }

  getLigneTotal(index: number): number {
    const item = this.produits.at(index).value;
    return (item.quantite || 0) * (item.prixUnitaire || 0);
  }

  get totalGeneral(): number {
    return this.produits.controls.reduce((sum, ctrl) => {
      const val = ctrl.value;
      return sum + (val.quantite || 0) * (val.prixUnitaire || 0);
    }, 0);
  }

  updateTotal(index: number) {
    // Pas nécessaire, recalculé automatiquement via getter
  }

  valider() {
    if (this.receptionForm.valid) {
      const dto: ReceptionDto = {
        fournisseur: this.receptionForm.value.fournisseur,
        produitRecuDtos: this.produits.value.map((prod: any) => ({
          produits: prod.produits,
          quantite: prod.quantite,
          total: prod.quantite * prod.prixUnitaire
        }))
      };
      this.modal.close(dto);
    }
  }

  cancel(): void {
    this.activeModal.dismiss('cancel');
  }
}
