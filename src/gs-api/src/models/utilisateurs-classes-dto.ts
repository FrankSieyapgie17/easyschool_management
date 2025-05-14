/* tslint:disable */
import { ClassesDTO } from './classes-dto';
import { UtilisateurListDto } from './utilisateur-list-dto';
export interface UtilisateursClassesDTO {
  classe?: ClassesDTO;
  etablissementId?: number;
  id?: number;
  utilisateur?: UtilisateurListDto;
}
