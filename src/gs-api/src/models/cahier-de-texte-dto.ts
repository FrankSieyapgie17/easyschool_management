/* tslint:disable */
import { LocalTime } from './local-time';
export interface CahierDeTexteDto {
  agent?: string;
  anneeAcademique?: number;
  classe?: number;
  dateoperation?: string;
  datesaisie?: string;
  debut?: LocalTime;
  etablissement?: number;
  id?: number;
  numcahiertexte?: string;
  observations?: string;
  personnel?: number;
}
