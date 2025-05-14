/* tslint:disable */
import { AuthentificationBean } from './authentification-bean';
export interface DeleteAssignationBean {
  authentificationBean?: AuthentificationBean;
  ssid_enseignantMatiereList?: Array<string>;
  ssid_enseignantMatiereListDeleted?: Array<string>;
  ssid_enseignantMatiereListNotDeleted?: Array<string>;
}
