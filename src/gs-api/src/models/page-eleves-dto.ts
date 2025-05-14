/* tslint:disable */
import { ElevesDTO } from './eleves-dto';
import { Pageable } from './pageable';
import { Sort } from './sort';
export interface PageElevesDTO {
  content?: Array<ElevesDTO>;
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
