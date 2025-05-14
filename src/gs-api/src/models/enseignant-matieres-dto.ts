/* tslint:disable */
import { ClassesDTO } from './classes-dto';
import { PersonnelListDTO } from './personnel-list-dto';
import { MatiereListDTO } from './matiere-list-dto';
export interface EnseignantMatieresDTO {
  anneeacademique?: number;
  classe?: ClassesDTO;
  enseignant?: PersonnelListDTO;
  etablissement?: number;
  id?: number;
  idLocal?: number;
  matiere?: MatiereListDTO;
  principal?: boolean;
  ssid_enseignant_matiere?: string;
}
