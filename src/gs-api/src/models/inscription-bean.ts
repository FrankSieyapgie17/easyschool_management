/* tslint:disable */
import { AuthentificationBean } from './authentification-bean';
import { InscriptionInfoBean } from './inscription-info-bean';
export interface InscriptionBean {
  authentificationBean?: AuthentificationBean;
  hasIdLocal?: boolean;
  idsLocalNonSynchronise?: Array<number>;
  indiceAnnee?: number;
  inscriptionInfoBeanList?: Array<InscriptionInfoBean>;
  maxResult?: number;
  ssid_caisse?: string;
  ssid_classe?: string;
  ssid_eleve?: string;
  toSynchronise?: boolean;
}
