import {Component, ViewChild} from '@angular/core';
import {PagetitleComponent} from "../../../config/pagetitle/pagetitle.component";
import {RouterLink} from "@angular/router";
import {TranslatePipe} from "@ngx-translate/core";
import {ContratDto} from "../../../../gs-api/src/models/contrat-dto";
import {CommonModule, DatePipe} from "@angular/common";
import {RhService} from "../../../../Services/rh.service";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {CreateContratComponent} from "./create-contrat/create-contrat.component";

@Component({
  selector: 'app-liste-contrat',
  standalone: true,
  imports: [
    PagetitleComponent,
    RouterLink,
    TranslatePipe,
    CommonModule,
    DatePipe
  ],
  templateUrl: './liste-contrat.component.html',
  styleUrl: './liste-contrat.component.scss'
})
export class ListeContratComponent {

  @ViewChild('contratModal') contratModal!: CreateContratComponent;
  contrats: ContratDto[] = [];

  constructor(private contratService: RhService,
              private ngbModal: NgbModal) {}

  ngOnInit(): void {
    this.contratService.getAllContrats().subscribe(data => {
      this.contrats = data;
    });
  }

  openAddModal(): void {
    const modalRef = this.ngbModal.open(CreateContratComponent, {size: 'lg', backdrop: 'static', animation: true});
    modalRef.closed.subscribe((res) => {
      if('success-client' === res) {
       // this.findAll();
      }
    })
  }

  getProgress(contrat: ContratDto): number {
    const now = new Date();
    const debut = new Date(contrat.dateDebut);
    const fin = new Date(contrat.dateFin);
    const elapsed = Math.min((now.getTime() - debut.getTime()), (fin.getTime() - debut.getTime()));
    return Math.round((elapsed / (fin.getTime() - debut.getTime())) * 100);
  }

}
