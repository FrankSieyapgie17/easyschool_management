/* tslint:disable */
import { ListMatriculeAbsenceDTO } from './list-matricule-absence-dto';
export interface SaisieAbsenceDTO {
  classe?: number;
  etablissement?: number;
  etat_saisie?: boolean;
  langue?: string;
  matriculeAbsenceDTOList?: Array<ListMatriculeAbsenceDTO>;
  trimestre?: number;
}
