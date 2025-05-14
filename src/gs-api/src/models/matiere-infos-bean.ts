/* tslint:disable */
import { ActionResultBean } from './action-result-bean';
export interface MatiereInfosBean {
  actionResultBean?: ActionResultBean;
  active?: boolean;
  animateur_pedagogique?: string;
  coefficient?: number;
  competence1?: string;
  competence2?: string;
  competence3?: string;
  enseignant?: string;
  idLocal?: number;
  libelleFamille?: string;
  libelleGroupe?: string;
  nomabreger?: string;
  nommatiere?: string;
  noteeliminatoire?: number;
  obligatoire?: boolean;
  passed?: boolean;
  position?: number;
  positionGroupe?: number;
  ssid_classe?: string;
  ssid_matiere?: string;
  total?: number;
  volumehorairehebdomadaire?: number;
}
