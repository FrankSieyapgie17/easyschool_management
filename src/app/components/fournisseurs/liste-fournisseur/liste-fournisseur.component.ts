import {Component, ViewChild} from '@angular/core';
import {TranslatePipe} from "@ngx-translate/core";
import {SearchFournisseurComponent} from "./search-fournisseur/search-fournisseur.component";
import {PagetitleComponent} from "../../../config/pagetitle/pagetitle.component";
import {Router} from "@angular/router";
import {FormBuilder} from "@angular/forms";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {AjoutFournisseurComponent} from "../ajout-fournisseur/ajout-fournisseur.component";
import {FournisseurDto} from "../../../../gs-api/src/models/fournisseur-dto";
import {StockService} from "../../../../Services/fournisseur.service";
import {LigneFournisseurComponent} from "./ligne-fournisseur/ligne-fournisseur.component";

@Component({
  selector: 'app-liste-fournisseur',
  standalone: true,
  imports: [
    TranslatePipe,
    SearchFournisseurComponent,
    PagetitleComponent,
    LigneFournisseurComponent
  ],
  templateUrl: './liste-fournisseur.component.html',
  styleUrl: './liste-fournisseur.component.scss'
})
export class ListeFournisseurComponent {
  @ViewChild('fournisseurModal') fournisseurModal!: AjoutFournisseurComponent;
  fournisseur$: FournisseurDto[] = [];

  errorMsg = '';

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private fournisseurService: StockService,
    private ngbModal: NgbModal
  ) {}

  searchForm= this.fb.group({
    nom: [],
    email: [],
    numTel: [],
    limite: [],
    status: [],
    classement: [true],
  });


  ngOnInit(): void {
    this.findAllFournisseur();
    console.log(this.findAllFournisseur());
  }



  openAddModal(): void {
    const modalRef = this.ngbModal.open(AjoutFournisseurComponent, {size: 'lg', backdrop: 'static', animation: true});
    modalRef.closed.subscribe((res) => {
      if('success-fournisseur' === res) {
        this.findAllFournisseur();
      }
    })
  }



  findAllFournisseur() {
    return this.fournisseurService.findByCriteria({
      nomFour: this.searchForm.value.nom,
      numTel: this.searchForm.value.numTel,
      classement: this.searchForm.value.classement,
      email: this.searchForm.value.email,
      actif: this.searchForm.value.status,
      limite:  this.searchForm.value.limite,
    }).subscribe({
      next: (response) => {
        console.log(response)
        this.fournisseur$ = response
      }
    });
  }

  handleSearch(event: any): void {
    this.searchForm = event;
    this.findAllFournisseur();
  }

  handleUpdate(event: any): void {
    if(event === 'success') {
      this.findAllFournisseur();
    } else {
      this.errorMsg = event;
    }
  }
}
