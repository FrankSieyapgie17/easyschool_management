import { Component } from '@angular/core';
import {FormsModule} from "@angular/forms";
import {DatePipe, NgIf} from "@angular/common";
import {FournisseurRapportDto} from "../../../../gs-api/src/models/fournisseur-rapport-dto";
import {StockService} from "../../../../Services/fournisseur.service";

@Component({
  selector: 'app-rapport-fournisseur',
  standalone: true,
  imports: [
    FormsModule,
    DatePipe,
    NgIf
  ],
  templateUrl: './rapport-fournisseur.component.html',
  styleUrl: './rapport-fournisseur.component.scss'
})
export class RapportFournisseurComponent {

  rapports: FournisseurRapportDto[] = [];
  searchTerm: string = '';
  totalFournisseurs: number = 0;
  totalProduitsRecus: number = 0;
  fournisseurDtos: FournisseurRapportDto[] = [];

  constructor(private rapportService: StockService) {}

  ngOnInit(): void {
    this.fetchRapports();
  }

  fetchRapports(): void {
    this.rapportService.genererRapport(this.searchTerm).subscribe((data) => {
      this.rapports = data || [];
      this.totalFournisseurs = this.rapports.length;
      this.totalProduitsRecus = this.rapports.reduce((sum, r) => sum + (r.totalProduitsRecus || 0), 0);
    });
  }

  onSearchChange(): void {
    this.fetchRapports();
  }
}
