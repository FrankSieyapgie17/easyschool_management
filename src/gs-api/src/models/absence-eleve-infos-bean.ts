/* tslint:disable */
import { ActionResultBean } from './action-result-bean';
export interface AbsenceEleveInfosBean {
  actionResultBean?: ActionResultBean;
  agent?: string;
  dateLecturetext?: string;
  datedesaisietext?: string;
  dateupdatetext?: string;
  idLocal?: number;
  libelleSequence?: string;
  libelleTrimestre?: string;
  ssid_absence_eleve?: string;
  ssid_classe?: string;
  ssid_eleve?: string;
  totalAbsence?: number;
  totalAbsenceJustified?: number;
  totalAbsenceNj?: number;
  type?: string;
}
