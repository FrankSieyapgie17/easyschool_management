/* tslint:disable */
import { ClassesDTO } from './classes-dto';
import { GroupeMatieresDTO } from './groupe-matieres-dto';
import { MatiereExcelDTO } from './matiere-excel-dto';
export interface MatiereSaveExcelDTO {
  classe?: ClassesDTO;
  etablissement?: number;
  groupe?: GroupeMatieresDTO;
  matiereExcelDTOList?: Array<MatiereExcelDTO>;
}
