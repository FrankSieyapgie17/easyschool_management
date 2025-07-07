/* tslint:disable */
import { FournisseurDto } from './fournisseur-dto';
import { ProduitRecuDto } from './produit-recu-dto';
export interface ReceptionDto {
  dateReception?: string;
  description?: string;
  fournisseurDto?: FournisseurDto;
  id?: number;
  produitRecuDtos?: Array<ProduitRecuDto>;
}
