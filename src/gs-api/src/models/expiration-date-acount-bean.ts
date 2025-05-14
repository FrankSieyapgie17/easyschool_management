/* tslint:disable */
import { AuthentificationBean } from './authentification-bean';
export interface ExpirationDateAcountBean {
  accesssysteme?: boolean;
  active?: boolean;
  authentificationBean?: AuthentificationBean;
  newDateExpirationText?: string;
  saisienote?: boolean;
  sendEmailMessage?: boolean;
  sendSmsMessage?: boolean;
  sendWhatsAppMessage?: boolean;
  ssid_personnel?: string;
  statut?: number;
}
