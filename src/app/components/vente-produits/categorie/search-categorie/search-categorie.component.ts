// search-categorie.component.ts
import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CategorieDto } from '../../../../../gs-api/src/models/categorie-dto';
import { GestionStock1categorieService } from '../../../../../gs-api/src/services/gestion-stock-1categorie.service';
import { NgSelectModule } from '@ng-select/ng-select';

@Component({
  selector: 'app-search-categorie',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    NgSelectModule
  ],
  templateUrl: './search-categorie.component.html',
  styleUrl: './search-categorie.component.scss'
})
export class SearchCategorieComponent implements OnInit {

  @Output() searchEvent = new EventEmitter();
  @Output() addEvent = new EventEmitter();

  private readonly fb: FormBuilder = inject(FormBuilder);
  private readonly categorieService: GestionStock1categorieService = inject(GestionStock1categorieService);

  searchForm = this.fb.group({
    nomCat: [],
    agent: []
  });

  categories: CategorieDto[] = [];

  ngOnInit(): void {
    this.findAllCategorie();
  }

  findAllCategorie() {
    return this.categorieService.findAllCategorie().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des catégories:', error);
      }
    });
  }

  refresh(): void {
    this.searchEvent.emit(this.searchForm);
  }

  openAddModal(): void {
    this.addEvent.emit();
  }

  search(): void {
    this.refresh();
  }
}
