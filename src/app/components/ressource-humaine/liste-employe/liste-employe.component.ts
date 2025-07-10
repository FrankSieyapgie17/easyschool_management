import {Component, ViewChild} from '@angular/core';
import {PagetitleComponent} from "../../../config/pagetitle/pagetitle.component";
import {RouterLink} from "@angular/router";
import {TranslatePipe} from "@ngx-translate/core";
import {FormBuilder} from "@angular/forms";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {EmployeDto} from "../../../../gs-api/src/models/employe-dto";
import {RhService} from "../../../../Services/rh.service";
import {CreateEmployeComponent} from "./create-employe/create-employe.component";
import {EmployeItemComponent} from "./employe-item/employe-item.component";

@Component({
  selector: 'app-liste-employe',
  standalone: true,
  imports: [
    PagetitleComponent,
    RouterLink,
    TranslatePipe,
    EmployeItemComponent
  ],
  templateUrl: './liste-employe.component.html',
  styleUrl: './liste-employe.component.scss'
})
export class ListeEmployeComponent {

  @ViewChild('employeModal') employeModal!: CreateEmployeComponent;

  employe$: EmployeDto[] = [];

  errorMsg = '';

  constructor(
    private fb: FormBuilder,
    private rhService: RhService,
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
    const modalRef = this.ngbModal.open(CreateEmployeComponent, {size: 'lg', backdrop: 'static', animation: true});
    modalRef.closed.subscribe((res) => {
      if('success-client' === res) {
        this.findAll();
      }
    })
  }



  findAll() {
    return this.rhService.getAllActiveEmployees().subscribe({
      next: (response) => {
        console.log(response)
        this.employe$ = response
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
