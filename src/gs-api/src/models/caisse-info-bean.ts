/* tslint:disable */
import { ActionResultBean } from './action-result-bean';
export interface CaisseInfoBean {
  actionResultBean?: ActionResultBean;
  codecaisse?: string;
  datefermeturetext?: string;
  dateouverturetext?: string;
  etat?: boolean;
  idLocal?: number;
  ipmachine?: string;
  machine?: string;
  montantbon?: number;
  montantcheque?: number;
  montantespeces?: number;
  nomAgent?: string;
  ssid_caisse?: string;
  totalcaisse?: number;
  usernameAgent?: string;
  version?: number;
}
