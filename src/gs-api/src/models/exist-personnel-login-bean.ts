/* tslint:disable */
import { AuthentificationBean } from './authentification-bean';
export interface ExistPersonnelLoginBean {
  authentificationBean?: AuthentificationBean;
  existLogin?: boolean;
  loginProposalList?: Array<string>;
  username?: string;
}
