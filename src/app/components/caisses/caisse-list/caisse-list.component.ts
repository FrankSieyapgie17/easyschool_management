import {Component, OnInit} from '@angular/core';
import {FormBuilder, ReactiveFormsModule} from '@angular/forms';
import {CaissesService} from '../caisses.service';
import {NgxPaginationModule} from 'ngx-pagination';
import {TranslatePipe} from '@ngx-translate/core';
import {take} from 'rxjs/operators';
import {DateTimeTransforme} from "../../../pipe/date-time-transforme";
import {LocalStorageSharedService} from "../../../util/local-storage-shared.service";
import {CaissesDTO} from "../../../../gs-api/src/models/caisses-dto";
import {Router} from "@angular/router";

@Component({
  selector: 'app-caisse-list',
  standalone: true,
  imports: [
    NgxPaginationModule,
    ReactiveFormsModule,

    DateTimeTransforme,
    DateTimeTransforme,
    TranslatePipe
  ],
  templateUrl: './caisse-list.component.html',
  styleUrl: './caisse-list.component.scss'
})
export class CaisseListComponent implements OnInit {
  idEtablissement: number;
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
    private route: Router,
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

  navigateToDetails(id: number) {
    this.route.navigate(['caisse/paiement', id]).then()
  }
}
