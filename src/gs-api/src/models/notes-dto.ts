/* tslint:disable */
import { ElevesDTO } from './eleves-dto';
import { MatiereListDTO } from './matiere-list-dto';
export interface NotesDto {
  agent?: string;
  coefficient?: number;
  eleve?: ElevesDTO;
  enseignant?: string;
  id?: number;
  idLocal?: number;
  idSequence?: number;
  idTrimestre?: number;
  libellenote?: string;
  libellerang?: string;
  matiere?: MatiereListDTO;
  mention?: string;
  numnote?: string;
  pourcentage?: number;
  rangnote?: number;
  total?: number;
  valeur?: number;
  version?: number;
}
