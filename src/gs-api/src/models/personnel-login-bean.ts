/* tslint:disable */
import { AuthentificationBean } from './authentification-bean';
export interface PersonnelLoginBean {
  authentificationBean?: AuthentificationBean;
  generateLogin?: boolean;
  login?: string;
  ssid_personnel?: string;
  statut?: number;
}
