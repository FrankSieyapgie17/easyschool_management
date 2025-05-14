/* tslint:disable */
import { ClassesDTO } from './classes-dto';
import { FamilleMatieresDTO } from './famille-matieres-dto';
import { GroupeMatieresDTO } from './groupe-matieres-dto';
export interface MatiereListDTO {
  active?: boolean;
  classe?: ClassesDTO;
  coefficient?: number;
  competence1?: string;
  competence2?: string;
  competence3?: string;
  enseignant?: string;
  etablissement?: number;
  famille?: FamilleMatieresDTO;
  groupe?: GroupeMatieresDTO;
  id?: number;
  idLocal?: number;
  nomabreger?: string;
  nommatiere?: string;
  noteeliminatoire?: number;
  obligatoire?: boolean;
  passed?: boolean;
  position?: number;
  ssid_matiere?: string;
  total?: number;
  volumehorairehebdomadaire?: number;
}
