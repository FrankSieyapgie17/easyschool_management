/* tslint:disable */
import { AbsenceEleveInfosBean } from './absence-eleve-infos-bean';
import { AuthentificationBean } from './authentification-bean';
export interface AbsenceEleveBean {
  absenceEleveInfosBeanList?: Array<AbsenceEleveInfosBean>;
  authentificationBean?: AuthentificationBean;
  hasIdLocal?: boolean;
  idsLocalNonSynchronise?: Array<number>;
  indiceAnnee?: number;
  langue?: string;
  libelleSequence?: string;
  libelleTrimestre?: string;
  maxResult?: number;
  ssid_classe?: string;
  ssid_eleve?: string;
  toSynchronise?: boolean;
}
