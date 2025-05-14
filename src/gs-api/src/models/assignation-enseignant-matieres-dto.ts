/* tslint:disable */
import { MatiereListDTO } from './matiere-list-dto';
export interface AssignationEnseignantMatieresDTO {
  idAnneeAcademique?: number;
  idClasse?: number;
  idEtablissement?: number;
  idPersonnel?: number;
  matiereListDTOList?: Array<MatiereListDTO>;
  principal?: boolean;
}
