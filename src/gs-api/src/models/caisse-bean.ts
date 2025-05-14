/* tslint:disable */
import { AuthentificationBean } from './authentification-bean';
import { CaisseInfoBean } from './caisse-info-bean';
export interface CaisseBean {
  authentificationBean?: AuthentificationBean;
  caisseInfoBeanList?: Array<CaisseInfoBean>;
  hasIdLocal?: boolean;
  idsLocalNonSynchronise?: Array<number>;
  maxResult?: number;
  toSynchronise?: boolean;
}
