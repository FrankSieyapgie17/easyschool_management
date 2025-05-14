/* tslint:disable */
import { AuthentificationBean } from './authentification-bean';
import { PersonnelInfosBean } from './personnel-infos-bean';
export interface PersonnelBean {
  authentificationBean?: AuthentificationBean;
  hasDateExpiration?: boolean;
  hasIdLocal?: boolean;
  hasLogin?: boolean;
  hasPhone?: boolean;
  idsLocalNonSynchronise?: Array<number>;
  maxResult?: number;
  nom_personnel?: string;
  personnelInfosBeanList?: Array<PersonnelInfosBean>;
  ssid_personnel?: string;
}
