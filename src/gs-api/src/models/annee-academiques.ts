/* tslint:disable */
import { Etablissements } from './etablissements';
export interface AnneeAcademiques {
  active?: boolean;
  afterOrEgale2019?: boolean;
  codeabreger?: string;
  codeanneeacademique?: string;
  datecloture?: string;
  datedebut?: string;
  datefin?: string;
  etablissement?: Etablissements;
  id?: number;
  indice?: number;
  libelleanneeacademique?: string;
  nombresequencemax?: number;
  objectif?: string;
  shortLibelle?: string;
}
