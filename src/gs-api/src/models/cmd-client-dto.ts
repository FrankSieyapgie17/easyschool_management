/* tslint:disable */
import { ClientDto } from './client-dto';
import { ProduitsDto } from './produits-dto';
export interface CmdClientDto {
  clientDto?: ClientDto;
  date_cmd?: string;
  date_livraison?: string;
  id?: number;
  produitsDto?: ProduitsDto;
  quantite?: number;
  statusCmd?: 'LIVREE' | 'EN_COURS' | 'ANNULEE';
}
