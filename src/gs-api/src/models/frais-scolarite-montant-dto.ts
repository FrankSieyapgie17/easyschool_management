/* tslint:disable */
import { FraisScolariteListDTO } from './frais-scolarite-list-dto';
export interface FraisScolariteMontantDTO {
  fraisScolarites?: Array<FraisScolariteListDTO>;
  montantExigible?: number;
  montantTotal?: number;
}
