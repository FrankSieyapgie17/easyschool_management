/* tslint:disable */
import { FiliereDTO } from './filiere-dto';
import { NiveauEtudesDTO } from './niveau-etudes-dto';
export interface ClassesDTO {
  active?: boolean;
  ageMax?: number;
  censeur?: string;
  codeabreger?: string;
  etablissement?: number;
  examen_officiel?: string;
  fichierBulletinAnnuel?: string;
  fichierBulletinSequentiel?: string;
  fichierBulletinTrimestriel?: string;
  fichierCarteScolaire?: string;
  fichierCertificatScolarite?: string;
  fichierRecuPayement?: string;
  filiere?: FiliereDTO;
  id?: number;
  idLocal?: number;
  infos_apee?: string;
  infos_ce?: string;
  langue?: string;
  niveauetude?: NiveauEtudesDTO;
  nomabreger?: string;
  nombreEleves?: number;
  nomclasse?: string;
  pourcentagevalidation?: number;
  professeurPrincipal?: string;
  serie_classe?: string;
  ssid_classe?: string;
  surveillant_general?: string;
  totaleleve?: number;
  vhAnnuel?: number;
  vhHebdo?: number;
  vhSequence?: number;
  vhTrimestre?: number;
}
