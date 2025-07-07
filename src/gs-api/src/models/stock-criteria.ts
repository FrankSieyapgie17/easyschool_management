import {ProduitsDto} from "./produits-dto";

export interface StockCriteria {
  limite?: number;
  classement?: boolean;
  typeClassement?: string;
  produit?: ProduitsDto;
  type?: TypeStock ;
  source?: SourceStock ;
  quantite?: number;
}

export enum TypeStock {

  ENTREE = 'ENTREE',
  SORTIE = 'SORTIE',
  CORRECT_PLUS = 'CORRECT_PLUS',
  CORRECT_MOINS = 'CORRECT_MOINS',
  CREATION = 'CREATION'
}


export enum SourceStock {
  Vente = 'Vente',
  Fournisseur = 'Fournisseur',
  CREATION = 'CREATION'
}
