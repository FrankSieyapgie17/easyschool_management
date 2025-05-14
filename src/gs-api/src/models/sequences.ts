/* tslint:disable */
import { Etablissements } from './etablissements';
import { Trimestres } from './trimestres';
export interface Sequences {
  active?: boolean;
  datedebut?: string;
  datefin?: string;
  etablissement?: Etablissements;
  id?: number;
  is_1er_Sequence?: boolean;
  is_1ere_Composition?: boolean;
  is_2eme_Composition?: boolean;
  is_2nd_Sequence?: boolean;
  is_3eme_Composition?: boolean;
  is_3rd_Sequence?: boolean;
  is_4th_Sequence?: boolean;
  is_5th_Sequence?: boolean;
  is_6th_Sequence?: boolean;
  libelleAnneeScolaireText?: string;
  libellesequence?: string;
  libellev2?: string;
  messagesequence?: string;
  myLibelleFr?: string;
  numerosequence?: number;
  numsequence?: string;
  pourcentage?: number;
  shortLibelle?: string;
  shortLibelleFull?: string;
  trimestre?: Trimestres;
}
