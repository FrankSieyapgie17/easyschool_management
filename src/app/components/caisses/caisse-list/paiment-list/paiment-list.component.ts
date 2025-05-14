import { Component } from '@angular/core';
import {DateTimeTransforme} from "../../../../pipe/date-time-transforme";
import {NgxPaginationModule} from "ngx-pagination";
import {FormBuilder, ReactiveFormsModule} from "@angular/forms";
import {TranslatePipe} from "@ngx-translate/core";
import {CaissesDTO} from "../../../../../gs-api/src/models/caisses-dto";
import {CaissesService} from "../../caisses.service";
import {LocalStorageSharedService} from "../../../../util/local-storage-shared.service";
import {take} from "rxjs/operators";

@Component({
  selector: 'app-paiment-list',
  standalone: true,
  imports: [
    DateTimeTransforme,
    NgxPaginationModule,
    ReactiveFormsModule,
    TranslatePipe
  ],
  templateUrl: './paiment-list.component.html',
  styleUrl: './paiment-list.component.scss'
})
export class PaimentListComponent {
  idEtablissement :number;
  caisseOpened = false;
  caisses: CaissesDTO[] = [];
  page = 1;
  max_items = 5;

  searchForm = this.fb.group({
    status: [true],
    order: ['desc'],
    max_items: [5]
  });

  constructor(
    private fb: FormBuilder,
    private caisseService: CaissesService,
    private localStorageService: LocalStorageSharedService
  ) {
  }

  ngOnInit(): void {
    this.idEtablissement = this.localStorageService.getIdEtablissement();
    this.findAll();
  }

  findAll(): void {
    this.caisseService.findAllCaisse({
      idEtablissement: this.idEtablissement,
      active: this.searchForm.get('status').value ?? undefined,
      ordreDeClassement: this.searchForm.get('order').value ?? undefined
    }).pipe(take(1)).subscribe((res) => {
      this.caisses = res;
    });
    this.max_items = this.searchForm.get('max_items').value ?? 5;
    this.findOpenCaisse();
  }

  findOpenCaisse(): void {
    this.caisseService.findOpenCaisse(this.idEtablissement).subscribe((res) => {
      this.getCaisseState(res);
    });
  }

  getCaisseState(dto: CaissesDTO): void {
    this.caisseOpened = !!dto;
  }

}
