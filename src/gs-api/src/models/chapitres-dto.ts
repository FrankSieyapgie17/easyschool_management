/* tslint:disable */
import { MatiereListDTO } from './matiere-list-dto';
export interface ChapitresDto {
  active?: boolean;
  anneeAcademique?: number;
  avancement?: number;
  classe?: number;
  description?: string;
  duree?: number;
  echeance?: string;
  etablissement?: number;
  id?: number;
  libelle?: string;
  matiere?: MatiereListDTO;
  numchapitre?: string;
  objectif?: string;
  periodicite?: string;
  pourcentage?: number;
}
