/* tslint:disable */
import { AuthentificationBean } from './authentification-bean';
import { MatiereInfosBean } from './matiere-infos-bean';
export interface MatiereBean {
  authentificationBean?: AuthentificationBean;
  hasIdLocal?: boolean;
  idsLocalNonSynchronise?: Array<number>;
  matiereInfosBeanList?: Array<MatiereInfosBean>;
  maxResult?: number;
  nommatiere?: string;
  ssid_classe?: string;
  toSynchronise?: boolean;
}
