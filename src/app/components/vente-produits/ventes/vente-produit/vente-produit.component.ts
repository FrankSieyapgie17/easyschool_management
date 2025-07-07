import { Component, Input, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms";
import { ProduitsDto } from "../../../../../gs-api/src/models/produits-dto";
import { VenteDto } from "../../../../../gs-api/src/models/vente-dto";
import { ClientDto } from "../../../../../gs-api/src/models/client-dto";
import { ActivatedRoute, Router } from "@angular/router";
import { CommonModule } from "@angular/common";
import { VenteService } from "../../../../../Services/vente.service";
import { ProduitService } from "../../../../../Services/produit.service";
import { ClientService } from "../../../../../Services/client.service";
import { ProduitCriteria } from "../../../../../gs-api/src/models/ProduitCriteria";
import { ToastManagerService } from "../../../../service/toast-manager.service";
import { PagetitleComponent } from "../../../../config/pagetitle/pagetitle.component";
import { ClientCriteria } from "../../../../../gs-api/src/models/ClientCriteria";

@Component({
  selector: 'app-vente-produit',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    PagetitleComponent,
  ],
  templateUrl: './vente-produit.component.html',
  styleUrl: './vente-produit.component.scss'
})
export class VenteProduitComponent implements OnInit {
  @Input() vente: VenteDto | null = null;

  produits: ProduitsDto[] = [];
  clients: ClientDto[] = [];
  isEditMode = false;
  venteId?: number;
  errMsg = '';

  form!: FormGroup;
  statutOptions = ['EN_COURS', 'VENDU', 'ANNULER'];

  constructor(
    private venteService: VenteService,
    private produitService: ProduitService,
    private clientService: ClientService,
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.loadInitialData();

    this.route.params.subscribe(params => {
      if (params['idVente']) {
        this.isEditMode = true;
        this.venteId = +params['idVente'];
        this.loadVente(this.venteId);
      }
    });
  }

  private initForm(): void {
    this.form = this.fb.group({
      clientDto: [null, [Validators.required]],
      statut: ['ANNULER'],
      produitVendu: [false],
      ligneVenteDtos: this.fb.array([
        this.createLigneVenteGroup()
      ]),
      totalVente: [0]
    });
  }

  createLigneVenteGroup(): FormGroup {
    return this.fb.group({
      produitsDto: [null, Validators.required],
      quantite: [1, [Validators.required, Validators.min(1)]],
      prixUnitaire: [{ value: 0, disabled: true }],
      total: [{ value: 0, disabled: true }]
    });
  }

  get lignes(): FormArray {
    return this.form.get('ligneVenteDtos') as FormArray;
  }

  private loadInitialData(): void {
    this.loadProduits();
    this.loadClients();
  }

  private loadClients(): void {
    this.clientService.findByCriteria(this.searchClientForm()).subscribe({
      next: (clients) => {
        this.clients = clients;
      },
      error: (err) => {
        ToastManagerService.toastError('Erreur lors du chargement des clients');
        console.error('Erreur lors du chargement des clients', err);
      }
    });
  }


  searchClientForm(): ClientCriteria {
    return {
      nom: '',
      classement: true,
      numTel: ''
    }
  }

  private loadProduits(): void {
    this.produitService.findByCriteria(this.searchProduitForm()).subscribe({
      next: (produits) => {
        this.produits = produits;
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

  private loadVente(id: number): void {
    this.venteService.getVenteById(id).subscribe({
      next: (vente) => {
        this.vente = vente;
        this.populateForm(this.vente);
      },
      error: (err) => {
        console.error('Erreur API:', err); // Debug 3
      }
    });
  }

  private populateForm(vente: VenteDto): void {
    while (this.lignes.length > 0) {
      this.lignes.removeAt(0);
    }

    console.log(vente.ligneVentes);

    const selectedClient = this.clients.find(c => c.id === vente.client.id);
    if (selectedClient) {
      this.form.patchValue({
        clientDto: selectedClient
      });
    }

    this.form.patchValue({
      statut: vente.statut,
      produitVendu: vente.produitVendu,
      totalVente: vente.totalVente
    });
    // ⚠️ Vider les lignes existantes avant d'ajouter les nouvelles
    const lignesArray = this.form.get('ligneVenteDtos') as FormArray;
    lignesArray.clear(); // plus sûr que while/removeAt()

    // ⚠️ Important : assure-toi que les produits sont chargés
    vente.ligneVentes?.forEach(ligne => {
      const produitInstance = this.produits.find(p => p.id === ligne.produitsDto?.id);
      const ligneGroup = this.fb.group({
        produitsDto: [produitInstance ?? ligne.produitsDto, Validators.required],
        quantite: [ligne.quantite, [Validators.required, Validators.min(1)]],
        prixUnitaire: [{ value: ligne.prixUnitaire, disabled: true }],
        total: [{ value: ligne.total, disabled: true }]
      });
      lignesArray.push(ligneGroup);
    });

    if (!vente.ligneVentes || vente.ligneVentes.length === 0) {
      lignesArray.push(this.createLigneVenteGroup());
    }

    this.updateTotalVente();
  }

  ajouterProduit(): void {
    this.lignes.push(this.createLigneVenteGroup());
  }

  supprimerProduit(index: number): void {
    if (this.lignes.length > 1) {
      this.lignes.removeAt(index);
      this.updateTotalVente();
    }
  }

  onProduitChange(index: number): void {
    const ligne = this.lignes.at(index);
    const produit = ligne.get('produitsDto')?.value;

    if (produit && produit.prixUnitaire) {
      // Mettre à jour le prix unitaire
      ligne.patchValue({
        prixUnitaire: produit.prixUnitaire
      });

      // Calculer le total de cette ligne
      this.calculateLineTotal(index);
    } else {
      ligne.patchValue({
        prixUnitaire: 0,
        total: 0
      });
    }

    this.updateTotalVente();
  }

  onQuantiteChange(index: number): void {
    this.calculateLineTotal(index);
    this.updateTotalVente();
  }

  private calculateLineTotal(index: number): void {
    const ligne = this.lignes.at(index);
    const quantite = ligne.get('quantite')?.value || 0;
    const prixUnitaire = ligne.get('prixUnitaire')?.value || 0;

    const total = quantite * prixUnitaire;
    ligne.patchValue({ total: total });
  }

  calculateTotal(): number {
    return this.lignes.controls.reduce((total, ligne) => {
      const ligneTotal = ligne.get('total')?.value || 0;
      return total + ligneTotal;
    }, 0);
  }

  private updateTotalVente(): void {
    const total = this.calculateTotal();
    this.form.patchValue({ totalVente: total });
  }

  enregistrerVente(): void {
    if (this.form.invalid) {
      this.markFormGroupTouched(this.form);
      ToastManagerService.toastError('Veuillez remplir correctement le formulaire');
      return;
    }

    const hasInvalidProducts = this.lignes.controls.some(ligne =>
      !ligne.get('produitsDto')?.value
    );

    if (hasInvalidProducts) {
      ToastManagerService.toastError('Veuillez sélectionner tous les produits');
      return;
    }

    const formValue = this.form.getRawValue();
    const vente: VenteDto = {
      client: formValue.clientDto,
      statut: formValue.statut,
      produitVendu: formValue.produitVendu,
      ligneVentes: formValue.ligneVenteDtos.map((ligne: any) => ({
        produitsDto: ligne.produitsDto,
        quantite: ligne.quantite,
        prixUnitaire: ligne.prixUnitaire,
        total: ligne.total
      })),
      totalVente: this.calculateTotal()
    };

    if (this.isEditMode && this.venteId) {
      this.updateVente(vente);
    } else {
      this.createVente(vente);
    }
  }

  private createVente(vente: VenteDto): void {
    this.venteService.createVente(vente).subscribe({
      next: () => {
        ToastManagerService.toastSuccess('Vente enregistrée avec succès');
        this.router.navigate(['/vente/liste_ventes']);
      },
      error: (err) => {

        ToastManagerService.toastError('Erreur lors de la création de la vente');
        console.error('Erreur lors de la création', err);
      }
    });
  }

  private updateVente(vente: VenteDto): void {
    // Cette méthode nécessiterait un service de mise à jour
    // Pour l'instant, on utilise createVente

  }

  private markFormGroupTouched(formGroup: FormGroup | FormArray): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      if (control instanceof FormGroup || control instanceof FormArray) {
        this.markFormGroupTouched(control);
      } else {
        control?.markAsTouched();
      }
    });
  }

  findProduitForm(): ProduitCriteria {
    return {
      nom: '',
      classement: true,
      actif: true,
    };
  }

  findAllProduit(): void {
    this.produitService.findByCriteria(this.findProduitForm()).subscribe({
      next: (produits) => {
        this.produits = produits;
      },
      error: (err) => {
        ToastManagerService.toastError("Erreur lors du chargement des produits");
        console.error('Erreur lors du chargement des produits:', err);
      }
    });
  }

  retour(): void {
    this.router.navigate(['/vente/liste_ventes']);
  }

  // Méthodes utilitaires pour le template
  isFieldInvalid(fieldName: string): boolean {
    const field = this.form.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  isLineFieldInvalid(index: number, fieldName: string): boolean {
    const field = this.lignes.at(index).get(fieldName);
    return !!(field && field.invalid && field.touched);
  }
}