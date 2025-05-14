/* tslint:disable */
import { AuthentificationBean } from './authentification-bean';
export interface ResetPasswordBean {
  authentificationBean?: AuthentificationBean;
  defaultpasseWord?: boolean;
  newUserPassword?: string;
  randompasseWord?: boolean;
  statut?: number;
  typeUser?: string;
  typedpasseWord?: boolean;
  user_login?: string;
}
