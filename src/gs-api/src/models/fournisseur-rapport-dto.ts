import {ProduitRecuDto} from "./produit-recu-dto";

export interface FournisseurRapportDto {
  nom: string;
  email: string;
  ville: string;
  totalProduitsRecus: number;
  derniereReception: Date;
  produitsRecus: ProduitRecuDto[];
}
