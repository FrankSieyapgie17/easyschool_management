/* tslint:disable */
import { AuthentificationBean } from './authentification-bean';
export interface AccountExistBean {
  authentificationBean?: AuthentificationBean;
  exist?: boolean;
  loginCompte?: string;
  typeUtilisateur?: string;
  userName?: string;
}
