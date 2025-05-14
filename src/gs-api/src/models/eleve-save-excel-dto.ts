/* tslint:disable */
import { Classes } from './classes';
import { EleveExcelDTO } from './eleve-excel-dto';
export interface EleveSaveExcelDTO {
  agent?: string;
  appliquerAlaSelection?: boolean;
  attribuerMatricule?: boolean;
  classe?: Classes;
  eleveExcelDTO?: Array<EleveExcelDTO>;
  etablissement?: number;
  formatDate?: string;
  gererScolarite?: boolean;
  inscrireEleves?: boolean;
  photo?: string;
}
