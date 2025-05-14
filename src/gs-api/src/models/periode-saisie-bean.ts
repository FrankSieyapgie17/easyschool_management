/* tslint:disable */
import { AuthentificationBean } from './authentification-bean';
import { PeriodeSaisieInfosBean } from './periode-saisie-infos-bean';
export interface PeriodeSaisieBean {
  authentificationBean?: AuthentificationBean;
  hasIdLocal?: boolean;
  idsLocalNonSynchronise?: Array<number>;
  indiceAnnee?: number;
  libelleSequence?: string;
  libelleTrimestre?: string;
  maxResult?: number;
  periodeSaisieInfosBeanList?: Array<PeriodeSaisieInfosBean>;
  ssid_classe?: string;
  toSynchronise?: boolean;
}
