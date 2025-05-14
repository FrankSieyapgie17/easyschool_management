/* tslint:disable */
import { ClassesDTO } from './classes-dto';
import { RubriquesDTO } from './rubriques-dto';
export interface FraisScolariteListDTO {
  anneeAcademique?: number;
  classe?: ClassesDTO;
  datelimitepaiement?: string;
  etablissement?: number;
  id?: number;
  libelle?: string;
  montant?: number;
  numeroTranche?: number;
  obligatoire?: boolean;
  pourcentage?: number;
  rubrique?: RubriquesDTO;
  statuteleve?: string;
  type?: string;
  typeTranche?: string;
}
