/* tslint:disable */
import { AuthentificationBean } from './authentification-bean';
export interface ReceivedNoteSsidsBean {
  authentificationBean?: AuthentificationBean;
  dateLecture?: string;
  ssid_receiverNote?: Array<string>;
  statut?: number;
}
