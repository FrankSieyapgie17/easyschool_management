/* tslint:disable */
import { AnneeAcademiquesDTO } from './annee-academiques-dto';
export interface TrimestreDTO {
  active?: boolean;
  anneeacademique?: AnneeAcademiquesDTO;
  convertDatedebut?: string;
  convertDatefin?: string;
  datedebut?: string;
  datedebutText?: string;
  datefin?: string;
  datefinText?: string;
  etablissement?: number;
  id?: number;
  libelleEn?: string;
  libellefr?: string;
  messagetrimestre?: string;
  nombresequence?: number;
  numerotrimestre?: number;
}
