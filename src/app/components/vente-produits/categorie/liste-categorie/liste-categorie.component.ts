// liste-categorie.component.ts
import {Component, Input, OnInit} from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { GestionStock1categorieService } from '../../../../../gs-api/src/services/gestion-stock-1categorie.service';
import { CategorieDto } from '../../../../../gs-api/src/models/categorie-dto';
import { SearchCategorieComponent } from '../search-categorie/search-categorie.component';
import { Observable } from 'rxjs';
import { CategorieLigneComponent } from './categorie-ligne/categorie-ligne.component';
import { AsyncPipe } from '@angular/common';
import {AjoutCategorieComponent} from "../ajout-categorie/ajout-categorie.component";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {RouterLink} from "@angular/router";
import {PagetitleComponent} from "../../../../config/pagetitle/pagetitle.component";
import {ensureSourceFileVersions} from "@angular-devkit/build-angular/src/tools/esbuild/angular/angular-host";
import {ToastManagerService} from "../../../../service/toast-manager.service";
import {map} from "rxjs/operators";
import {CategorieService} from "../../../../../Services/categorie.service";

@Component({
  selector: 'app-liste-categorie',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    SearchCategorieComponent,
    CategorieLigneComponent,
    AsyncPipe,
    RouterLink,
    PagetitleComponent
  ],
  templateUrl: './liste-categorie.component.html',
  styleUrl: './liste-categorie.component.scss'
})
export class ListeCategorieComponent implements OnInit {
  category$: Observable<CategorieDto[] | []> | undefined;
  errorMsg = '';
  @Input() search : CategorieDto;

  constructor(
    private categoryService: GestionStock1categorieService,
    private serviceCategorie: CategorieService,
    private fb: FormBuilder,
    private ngbModal: NgbModal
  ) {}

  searchForm = this.fb.group({
    nomCat: [],
    agent: []
  });

  ngOnInit(): void {
    this.searchForm.valueChanges.subscribe(() => {
      this.refresh();
    });
    this.refresh();
  }

  refresh(): void {
    const { nomCat, agent } = this.searchForm.value;

    // Better way to check if values are filled
    const hasNomCat = nomCat !== null && nomCat !== undefined && nomCat !== '' && nomCat?.trim() !== '';
    const hasAgent = agent !== null && agent !== undefined && agent !== '' && agent?.trim() !== '';

    const filledCriteria = [ hasNomCat, hasAgent].filter(Boolean).length;

    if (filledCriteria > 1) {
      ToastManagerService.toastError("Erreur : on ne peut faire la recherche que sur un seul critère à la fois.");
      return;
    }

    if (hasNomCat) {
      this.category$ = this.findByNom();
    } else if (hasAgent) {
      this.category$ = this.findByAgent();
    } else {
      this.category$ = this.findAll();
    }
  }


  load(): void {
    this.category$ = this.findAll();
  }

  findAll(): Observable<CategorieDto[] | []> {
    return this.categoryService.findAllCategorie();
  }

  findByAgent(): Observable<CategorieDto[] | []> {
    return this.serviceCategorie.findByAgent(this.searchForm.value.agent)
  }

  findByNom(): Observable<CategorieDto[] | []> {
    return this.categoryService.findByNomClientCategorie(this.searchForm.value.nomCat);
  }


  handleSearch(event: any): void {
    this.searchForm = event;
    this.refresh();
  }

  openModal(): void {
    const modalRef = this.ngbModal.open(AjoutCategorieComponent, {size: 'lg', backdrop: 'static', animation: true});
    modalRef.closed.subscribe((res) => {
      if('success-category' === res) {
        this.load();
      }
    })
  }

  handleUpdate(event: any): void {
    if (event === 'success-etablissement') {
      this.load();
    } else {
      this.errorMsg = event;
    }
  }

  btnNewSuppliers(): void {
    // À implémenter plus tard pour l'ajout
    console.log("Bouton ajouter cliqué");
  }
}
