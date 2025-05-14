/* tslint:disable */
import { AuthentificationBean } from './authentification-bean';
export interface ReceivedAbsenceSsidsBean {
  authentificationBean?: AuthentificationBean;
  ssid_received_absence?: Array<string>;
  statut?: number;
}
