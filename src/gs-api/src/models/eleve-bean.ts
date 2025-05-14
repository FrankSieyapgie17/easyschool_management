/* tslint:disable */
import { AuthentificationBean } from './authentification-bean';
import { EleveInfosBean } from './eleve-infos-bean';
export interface EleveBean {
  authentificationBean?: AuthentificationBean;
  eleveInfosBeanList?: Array<EleveInfosBean>;
  hasIdLocal?: boolean;
  idsLocalNonSynchronise?: Array<number>;
  maxResult?: number;
}
