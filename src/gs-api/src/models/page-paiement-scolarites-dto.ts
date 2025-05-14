/* tslint:disable */
import { PaiementScolaritesDTO } from './paiement-scolarites-dto';
import { Pageable } from './pageable';
import { Sort } from './sort';
export interface PagePaiementScolaritesDTO {
  content?: Array<PaiementScolaritesDTO>;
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
