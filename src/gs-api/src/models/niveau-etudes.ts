/* tslint:disable */
import { Cycles } from './cycles';
import { Etablissements } from './etablissements';
export interface NiveauEtudes {
  cycle?: Cycles;
  datecreation?: string;
  datemodification?: string;
  etablissement?: Etablissements;
  id?: number;
  libelle?: string;
  numeroniveau?: number;
  numniveauetude?: string;
}
