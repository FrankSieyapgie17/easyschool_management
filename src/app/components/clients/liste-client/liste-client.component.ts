import {Component, OnInit, ViewChild} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {ClientDto} from '../../../../gs-api/src/models/client-dto';
import {SearchClientComponent} from '../search-client/search-client.component';
import {TranslatePipe} from '@ngx-translate/core';
import {PagetitleComponent} from '../../../config/pagetitle/pagetitle.component';
import {AjoutClientComponent} from '../ajout-client/ajout-client.component';
import {CommonModule} from '@angular/common';
import {ClientService} from "../../../../Services/client.service";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {FormBuilder} from "@angular/forms";
import {LigneClientComponent} from "./ligne-client/ligne-client.component";

@Component({
  selector: 'app-liste-client',
  standalone: true,
  imports: [
    SearchClientComponent,
    TranslatePipe,
    PagetitleComponent,
    CommonModule,
    RouterLink,
    LigneClientComponent
  ],
  templateUrl: './liste-client.component.html',
  styleUrl: './liste-client.component.scss'
})
export class ListeClientComponent implements OnInit {
  @ViewChild('clientModal') clientModal!: AjoutClientComponent;

  clients$: ClientDto[] = [];

  errorMsg = '';

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private clientService: ClientService,
    private ngbModal: NgbModal
  ) {}

  searchForm= this.fb.group({
    nom: [],
    email: [],
    numTel: [],
    limite: [],
    classement: [true],
  });


  ngOnInit(): void {
    this.findAll();
  }

  openAddModal(): void {
    const modalRef = this.ngbModal.open(AjoutClientComponent, {size: 'lg', backdrop: 'static', animation: true});
    modalRef.closed.subscribe((res) => {
      if('success-client' === res) {
        this.findAll();
      }
    })
  }



  findAll() {
    return this.clientService.findByCriteria({
      nom: this.searchForm.value.nom,
      numTel: this.searchForm.value.numTel,
      classement: true,
     email: this.searchForm.value.email,
      limite:  50,
    }).subscribe({
      next: (response) => {
        console.log(response)
        this.clients$ = response
      }
    });
  }

  handleSearch(event: any): void {
    this.searchForm = event;
    this.findAll();
  }

  handleUpdate(event: any): void {
    if(event === 'success') {
      this.findAll();
    } else {
      this.errorMsg = event;
    }
  }
}
