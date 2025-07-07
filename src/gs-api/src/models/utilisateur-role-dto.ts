/* tslint:disable */
import { RolesDto } from './roles-dto';
import { UtilisateurDto } from './utilisateur-dto';
export interface UtilisateurRoleDto {
  roles?: Array<RolesDto>;
  utilisateurDto?: UtilisateurDto;
}
