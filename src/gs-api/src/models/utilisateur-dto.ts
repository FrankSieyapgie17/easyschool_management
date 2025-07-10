/* tslint:disable */
import { RolesDto } from './roles-dto';
export interface UtilisateurDto {
  email?: string;
  id?: number;
  login?: string;
  nom?: string;
  password?: string;
  updateDate?: string;
  extension?: string;
  byteImage?: Array<ArrayBuffer>;
  image?: string;
  roles?: Array<RolesDto>;
  tel?: string;
}
