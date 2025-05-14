/* tslint:disable */
import { LocalTime } from './local-time';
export interface AssiduitePersonnelDto {
  agent?: string;
  anneeAcademique?: number;
  comptabiliser?: boolean;
  dateassiduite?: string;
  datesaisie?: string;
  debut?: LocalTime;
  duree?: number;
  etablissement?: number;
  fin?: LocalTime;
  id?: number;
  justified?: boolean;
  libelle?: string;
  numassiduite?: string;
  personnel?: number;
  rubrique?: string;
}
