/* tslint:disable */
import { ProduitsDto } from './produits-dto';
import { ReceptionDto } from './reception-dto';
export interface ProduitRecuDto {
  dateRecep?: string;
  id?: number;
  produitsDto?: ProduitsDto;
  quantite?: number;
  receptionDto?: ReceptionDto;
}
