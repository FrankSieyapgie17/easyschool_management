/* tslint:disable */
import { ActionResultBean } from './action-result-bean';
export interface PeriodeSaisieInfosBean {
  actionResultBean?: ActionResultBean;
  active?: boolean;
  agent?: string;
  datedebut?: string;
  datefin?: string;
  idLocal?: number;
  libelleSequence?: string;
  libelleTrimestre?: string;
  nature?: string;
  ssid_classe?: string;
  ssid_periode_saisie?: string;
  type?: string;
}
