/* tslint:disable */
import { GroupeutilisateursDTO } from './groupeutilisateurs-dto';
export interface UtilisateurCreateDto {
  accorderreduction?: boolean;
  activated?: boolean;
  changemarkafterclosesequence?: boolean;
  controlesaisienote?: boolean;
  dateExpication?: string;
  dateExpirationOtp?: string;
  defaultpasseWord?: boolean;
  email?: string;
  enregistrereleve?: boolean;
  etablissementParDefaut?: number;
  etablissementUnique?: boolean;
  generateLogin?: boolean;
  groupe?: GroupeutilisateursDTO;
  idsEtablissement?: Array<number>;
  inscrireeleve?: boolean;
  login?: string;
  managerteacher?: boolean;
  modifiereleve?: boolean;
  montantMinimunInscription?: boolean;
  nomComplet?: string;
  otp?: string;
  password?: string;
  payementpension?: boolean;
  printreportcard?: boolean;
  randompasseWord?: boolean;
  saisieabsence?: boolean;
  saisienoteleve?: boolean;
  sendEmailMsg?: boolean;
  sendSmsMsg?: boolean;
  sendWhatsappMsg?: boolean;
  superAdmin?: boolean;
  telephone?: string;
  transfertstudent?: boolean;
  typedpasseWord?: boolean;
}
