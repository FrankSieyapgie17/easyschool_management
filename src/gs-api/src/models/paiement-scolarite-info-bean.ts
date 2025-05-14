/* tslint:disable */
import { ActionResultBean } from './action-result-bean';
export interface PaiementScolariteInfoBean {
  actionResultBean?: ActionResultBean;
  codebarre?: string;
  datepaiementtext?: string;
  detailsPayement?: string;
  idLocal?: number;
  indiceAnnee?: number;
  modepayement?: string;
  montant?: number;
  montantlettre?: string;
  nomAgent?: string;
  numbon?: string;
  numpaiement?: string;
  observation?: string;
  soldeEleve?: number;
  ssid_caisse?: string;
  ssid_classe?: string;
  ssid_eleve?: string;
  ssid_paiementscolarite?: string;
  typepayement?: string;
  usernameAgent?: string;
  version?: number;
}
