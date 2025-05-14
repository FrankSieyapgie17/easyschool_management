/* tslint:disable */
import { AuthentificationBean } from './authentification-bean';
import { EnseignantMatiereAssignationInfosBean } from './enseignant-matiere-assignation-infos-bean';
export interface EnseignantMatiereBean {
  authentificationBean?: AuthentificationBean;
  enseignantMatiereAssignationInfosBeanList?: Array<EnseignantMatiereAssignationInfosBean>;
  hasIdLocal?: boolean;
  idsLocalNonSynchronise?: Array<number>;
  maxResult?: number;
  ssid_personnel?: string;
}
