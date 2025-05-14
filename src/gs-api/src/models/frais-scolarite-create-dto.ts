/* tslint:disable */
export interface FraisScolariteCreateDTO {
  allClassesOfEtablissement?: boolean;
  anneeAcademique?: number;
  classe?: number;
  datelimitepaiement?: string;
  etablissement?: number;
  libelle?: string;
  montant?: number;
  numeroTranche?: number;
  numscolarite?: string;
  obligatoire?: boolean;
  optionnel?: boolean;
  otherClasses?: Array<number>;
  pourcentage?: number;
  rubrique?: number;
  selectionClasses?: boolean;
  statuteleve?: string;
  type?: string;
  typeTranche?: string;
}
