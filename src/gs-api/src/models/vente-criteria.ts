import { ClientDto } from "./client-dto";
import { ProduitsDto } from "./produits-dto";

export interface VenteCriteria {
  statut?: 'EN_COURS' | 'VENDU' | 'ANNULER';
  idClient?: number;
  idProd?: number;
  dateVente?: string;
  limite?: number;
  classement?: boolean;
  typeClassement?: string;
  totalVente?: number;
}

export enum StatutVente {
  EN_COURS = 'EN_COURS',
  VENDU = 'VENDU',
  ANNULER = 'ANNULER'
}
