/* tslint:disable */
import { LocalTime } from './local-time';
export interface PointagePersonnelDto {
  agent?: string;
  anneeacademique?: number;
  classe?: number;
  datepointage?: string;
  datesaisie?: string;
  debut?: LocalTime;
  duree?: number;
  etablissement?: number;
  fin?: LocalTime;
  id?: number;
  libelleclasse?: string;
  libellematiere?: string;
  matiere?: number;
  personnel?: number;
}
