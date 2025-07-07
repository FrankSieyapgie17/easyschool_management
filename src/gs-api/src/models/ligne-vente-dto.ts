/* tslint:disable */
import { ProduitsDto } from './produits-dto';
export interface LigneVenteDto {
  id?: number;
  prixUnitaire?: number;
  produitsDto?: ProduitsDto;
  produitId?: number;
  quantite?: number;
  total?: number;
}
