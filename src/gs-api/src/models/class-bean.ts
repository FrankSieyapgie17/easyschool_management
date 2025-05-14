/* tslint:disable */
import { AuthentificationBean } from './authentification-bean';
import { ClasseInfosBean } from './classe-infos-bean';
export interface ClassBean {
  authentificationBean?: AuthentificationBean;
  classeInfosBeans?: Array<ClasseInfosBean>;
  hasIdLocal?: boolean;
  idsLocalNonSynchronise?: Array<number>;
  maxResult?: number;
  nomclasse?: string;
  ssid_classe?: string;
  toSynchronise?: boolean;
}
