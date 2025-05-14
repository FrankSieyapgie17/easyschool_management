/* tslint:disable */
import { AnneeAcademiques } from './annee-academiques';
import { Etablissements } from './etablissements';
export interface Trimestres {
  active?: boolean;
  anneeacademique?: AnneeAcademiques;
  cc1?: string;
  cc2?: string;
  datedebut?: string;
  datefin?: string;
  etablissement?: Etablissements;
  id?: number;
  is_1er_Trimestre?: boolean;
  is_2nd_Trimestre?: boolean;
  is_3rd_Trimestre?: boolean;
  libelle?: string;
  libelleAnneeScolaireText?: string;
  libelleEn?: string;
  libellefr?: string;
  messagetrimestre?: string;
  myLibelleAndYear?: string;
  myLibelleEn?: string;
  myLibelleFr?: string;
  nombresequence?: number;
  numerotrimestre?: number;
  numtrimestre?: string;
  shortLibelle?: string;
  shortLibelleFull?: string;
}
