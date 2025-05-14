/* tslint:disable */
import { InscriptionsDTO } from './inscriptions-dto';
import { Pageable } from './pageable';
import { Sort } from './sort';
export interface PageInscriptionsDTO {
  content?: Array<InscriptionsDTO>;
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
