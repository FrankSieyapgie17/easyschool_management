/* tslint:disable */
import { GroupeutilisateursDTO } from './groupeutilisateurs-dto';
export interface UtilisateurCreateAccountDto {
  dateExpication?: string;
  defaultpasseWord?: boolean;
  groupe?: GroupeutilisateursDTO;
  id?: number;
  idsEtablissement?: Array<number>;
  login?: string;
  nomComplet?: string;
  password?: string;
  randompasseWord?: boolean;
  typedpasseWord?: boolean;
}
