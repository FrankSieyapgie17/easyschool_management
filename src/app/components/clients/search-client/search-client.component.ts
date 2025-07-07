import {Component, EventEmitter, inject, Output, OnInit, Input} from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ClientDto } from '../../../../gs-api/src/models/client-dto';
import { ClientCriteria } from '../../../../gs-api/src/models/ClientCriteria';
import {ClientService} from "../../../../Services/client.service";
import {NgSelectModule} from "@ng-select/ng-select";

@Component({
  selector: 'app-search-client',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, NgSelectModule],
  templateUrl: './search-client.component.html',
  styleUrl: './search-client.component.scss'
})
export class SearchClientComponent implements OnInit {
  @Output() searchEvent = new EventEmitter();
 @Input() isClassement: boolean = true;

  private readonly fb: FormBuilder = inject(FormBuilder);

  searchForm= this.fb.group({
    nom: [],
    email: [],
    numTel: [],
    limite: [],
    classement: [true],
  });

  clients: ClientDto[] = [];

  ngOnInit(): void {
  }

  reset(): void {
    this.searchForm.reset({
      nom: '',
      email: '',
      numTel: '',
      limite: '',
      classement: false,
    });
  }

  refresh(): void {
    this.searchEvent.emit(this.searchForm)
  }

}
