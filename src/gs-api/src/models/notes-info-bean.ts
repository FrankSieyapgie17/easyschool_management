/* tslint:disable */
import { ActionResultBean } from './action-result-bean';
export interface NotesInfoBean {
  actionResultBean?: ActionResultBean;
  active?: boolean;
  agent?: string;
  coefficient?: number;
  dateLecturetext?: string;
  datesaisietext?: string;
  dateupdatetext?: string;
  enseignant?: string;
  idLocal?: number;
  libellenote?: string;
  libellerang?: string;
  libellesequence?: string;
  libelletrimestre?: string;
  mention?: string;
  numnote?: string;
  pourcentage?: number;
  rangnote?: number;
  ssid_classe?: string;
  ssid_eleve?: string;
  ssid_matiere?: string;
  ssid_note?: string;
  synchronise?: boolean;
  total?: number;
  valeur?: number;
  version?: number;
}
