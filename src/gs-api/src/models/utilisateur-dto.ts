/* tslint:disable */
import { RolesDto } from './roles-dto';
export interface UtilisateurDto {
  email?: string;
  id?: number;
  login?: string;
  nom?: string;
  password?: string;
  roles?: Array<RolesDto>;
  tel?: string;
}
