/* tslint:disable */
import { ScolariteEtudiantsDTO } from './scolarite-etudiants-dto';
import { Pageable } from './pageable';
import { Sort } from './sort';
export interface PageScolariteEtudiantsDTO {
  content?: Array<ScolariteEtudiantsDTO>;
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
