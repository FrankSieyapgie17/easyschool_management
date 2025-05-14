/* tslint:disable */
import { AnneeAcademiques } from './annee-academiques';
import { Classes } from './classes';
import { Eleves } from './eleves';
import { Etablissements } from './etablissements';
import { Sequences } from './sequences';
import { Trimestres } from './trimestres';
export interface AbsencesEleves {
  agent?: string;
  anneeacademique?: AnneeAcademiques;
  classe?: Classes;
  dateLecture?: string;
  datecreation?: string;
  datemodification?: string;
  datesaisie?: string;
  eleve?: Eleves;
  etablissement?: Etablissements;
  id?: number;
  idLocal?: number;
  observation?: string;
  sequence?: Sequences;
  ssid_absence_eleve?: string;
  synchronise?: boolean;
  totalAbsence?: number;
  totalAbsenceJustified?: number;
  totalAbsenceNj?: number;
  trimestre?: Trimestres;
  type?: string;
  version?: number;
}
