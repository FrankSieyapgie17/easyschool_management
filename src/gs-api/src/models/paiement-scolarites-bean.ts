/* tslint:disable */
import { AuthentificationBean } from './authentification-bean';
import { PaiementScolariteInfoBean } from './paiement-scolarite-info-bean';
export interface PaiementScolaritesBean {
  authentificationBean?: AuthentificationBean;
  hasIdLocal?: boolean;
  idsLocalNonSynchronise?: Array<number>;
  indiceAnnee?: number;
  maxResult?: number;
  paiementScolariteInfoBeanList?: Array<PaiementScolariteInfoBean>;
  ssid_caisse?: string;
  ssid_classe?: string;
  ssid_eleve?: string;
  toSynchronise?: boolean;
}
