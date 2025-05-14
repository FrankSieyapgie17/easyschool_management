/* tslint:disable */
import { ActionResultBean } from './action-result-bean';
export interface ClasseInfosBean {
  actionResultBean?: ActionResultBean;
  active?: boolean;
  ageMax?: number;
  censeur?: string;
  codeabreger?: string;
  datesaisietext?: string;
  dateupdatetext?: string;
  examen_officiel?: string;
  idLocal?: number;
  infos_apee?: string;
  infos_ce?: string;
  langue?: string;
  libelleCycle?: string;
  libelleFiliere?: string;
  libelleNiveau?: string;
  nomabreger?: string;
  nomclasse?: string;
  numerocycle?: number;
  numerofiliere?: number;
  numeroniveau?: number;
  pourcentagevalidation?: number;
  professeur_principal?: string;
  serie_classe?: string;
  ssid_classe?: string;
  surveillant_general?: string;
  totaleleve?: number;
  vhAnnuel?: number;
  vhHebdo?: number;
  vhSequence?: number;
  vhTrimestre?: number;
}
