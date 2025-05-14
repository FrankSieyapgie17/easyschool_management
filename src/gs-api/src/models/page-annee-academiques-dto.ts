/* tslint:disable */
import { AnneeAcademiquesDTO } from './annee-academiques-dto';
import { Pageable } from './pageable';
import { Sort } from './sort';
export interface PageAnneeAcademiquesDTO {
  content?: Array<AnneeAcademiquesDTO>;
  empty?: boolean;
  first?: boolean;
  last?: boolean;
  number?: number;
  numberOfElements?: number;
  pageable?: Pageable;
  size?: number;
  sort?: Sort;
  totalElements?: number;
  totalPages?: number;
}
