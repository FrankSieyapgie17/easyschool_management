import {Component, OnInit} from '@angular/core';
import {DateTimeTransforme} from "../../../../pipe/date-time-transforme";
import {NgxPaginationModule} from "ngx-pagination";
import {FormBuilder, ReactiveFormsModule} from "@angular/forms";
import {TranslatePipe} from "@ngx-translate/core";
import {CaissesDTO} from "../../../../../gs-api/src/models/caisses-dto";
import {LocalStorageSharedService} from "../../../../util/local-storage-shared.service";
import {ActivatedRoute} from "@angular/router";
import {PaiementScolariteApiService} from "../../../../../gs-api/src/services/paiement-scolarite-api.service";
import {PagePaiementScolaritesDTO} from "../../../../../gs-api/src/models/page-paiement-scolarites-dto";
import {ClassesApiService} from "../../../../../gs-api/src/services/classes-api.service";
import {Observable, takeUntil} from "rxjs";
import {ClassesDTO} from "../../../../../gs-api/src/models/classes-dto";
import {ModepayementsApiService} from "../../../../../gs-api/src/services/modepayements-api.service";
import {ModePayementsDTO} from "../../../../../gs-api/src/models/mode-payements-dto";
import {AsyncPipe} from "@angular/common";
import {PaiementScolaritesDTO} from "../../../../../gs-api/src/models/paiement-scolarites-dto";
import {CaissesApiService} from "../../../../../gs-api/src/services/caisses-api.service";

@Component({
  selector: 'app-paiment-list',
  standalone: true,
  imports: [
    DateTimeTransforme,
    NgxPaginationModule,
    ReactiveFormsModule,
    TranslatePipe,
    AsyncPipe
  ],
  templateUrl: './paiment-list.component.html',
  styleUrl: './paiment-list.component.scss'
})
export class PaimentListComponent implements OnInit {


  idEtablissement: number;

  page = 1;
  max_items = 5;
  caisse: CaissesDTO = {};
  paiements: PagePaiementScolaritesDTO = {}
  modePaiements$ :  Observable<Array<ModePayementsDTO>>;

  $classes: Observable<ClassesDTO[]>;
  searchForm = this.fb.group({
    classe: [null],
    nomEleve: [null],
    modepaiement: [''],
    typePaiement: [''],
    agent: [''],
    dateDebut: [''],
    dateFin: [''],
    order: ['desc'],
    max_items: [5]
  });

  constructor(
    private fb: FormBuilder,
    private localStorageService: LocalStorageSharedService,
    private paiementService: PaiementScolariteApiService,
    private activatedRoute: ActivatedRoute,
    private CaisseService: CaissesApiService,
    private localeStorageService: LocalStorageSharedService,
    private classesService: ClassesApiService,
    private modepaiementService: ModepayementsApiService
  ) {
  }

  ngOnInit(): void {
    this.idEtablissement = this.localStorageService.getIdEtablissement();
    this.findAllClasses();
    this.findAlleModePaiement();
    this.findAll();
    this.findCaisseById();
  }

  findCaisseById(){
    this.CaisseService.findCaisseById(this.activatedRoute.snapshot.params['id']).subscribe(
      caisse=> this.caisse = caisse
    )
  }


  findAllClasses(): void {
    this.$classes = this.classesService.findAll({
      idEtablissement: this.localStorageService.getIdEtablissement()
    });
  }
  findAlleModePaiement(): void {
   this. modePaiements$ =  this.modepaiementService.findAll({
      idEtablissement: this.localStorageService.getIdEtablissement()
    })
  }

  findAll(): void {
    this.paiementService.findAll({
      idClasse: this.searchForm.value.classe,
      nomEleve: this.searchForm.value.nomEleve,
      modepayement: this.searchForm.value.modepaiement,
      typepayement: this.searchForm.value.typePaiement,
      agent: this.searchForm.value.agent,
      dateDebut: this.searchForm.value.dateDebut,
      dateFin: this.searchForm.value.dateFin,
      idEtablissement: this.idEtablissement,
      idCaisse: Number(this.activatedRoute.snapshot.params['id']),
      idAnneeAcademique: this.localeStorageService.getAnneAcademique(),
      ordreApartirDe: this.searchForm.value.order,
      maxResult: this.searchForm.value.max_items,
      page: this.page
    }).subscribe((res: PagePaiementScolaritesDTO) => {
      this.paiements = res
    })
  }

  onPageChange(selectedPage: number) {
    this.page = selectedPage;
    this.findAll();
  }

  protected readonly open = open;
  total: number = 1000000;

  openDetails(paiement: PaiementScolaritesDTO) {

  }

  return() {
    history.back();
  }
}
