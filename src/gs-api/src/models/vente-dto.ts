/* tslint:disable */
import { ClientDto } from './client-dto';
import { LigneVenteDto } from './ligne-vente-dto';
export interface VenteDto {
  client?: ClientDto;
  dateVente?: string;
  id?: number;
  ligneVentes?: Array<LigneVenteDto>;
  produitVendu?: boolean;
  statut?: 'EN_COURS' | 'ANNULER' | 'VENDU';
  totalVente?: number;
}
