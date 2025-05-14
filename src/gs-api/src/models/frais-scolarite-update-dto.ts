/* tslint:disable */
export interface FraisScolariteUpdateDTO {
  datelimitepaiement?: string;
  fraisScolaritesGlobal?: Array<number>;
  libelle?: string;
  montant?: number;
  numeroTranche?: number;
  numscolarite?: string;
  obligatoire?: boolean;
  optionel?: boolean;
  pourcentage?: number;
  statuteleve?: string;
  type?: string;
  typeTranche?: string;
}
