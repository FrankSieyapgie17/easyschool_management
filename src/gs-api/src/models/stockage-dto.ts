/* tslint:disable */
import { ProduitsDto } from './produits-dto';
import { ReceptionDto } from './reception-dto';
export interface StockageDto {
  id?: number;
  lastStockageDate?: string;
  idProd?: number;
  produits?: ProduitsDto;
  quantite?: number;
  reception?: ReceptionDto;
  sourceStock?: 'Vente' | 'Fournisseur' | 'CREATION';
  typeStock?: 'ENTREE' | 'SORTIE' | 'CORERECT_PLUS' | 'CORRECT_MOINS' | 'CREATION';
}
