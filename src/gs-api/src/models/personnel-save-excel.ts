/* tslint:disable */
import { PersonnelExcellDto } from './personnel-excell-dto';
export interface PersonnelSaveExcel {
  attribuerMatricule?: boolean;
  formatDate?: string;
  fusioner?: boolean;
  idEtablissement?: number;
  personnelExcellDtoList?: Array<PersonnelExcellDto>;
}
