/* tslint:disable */
export interface ClassesCreateDTO {
  active?: boolean;
  ageMax?: number;
  censeur?: string;
  classeexamen?: boolean;
  codeabreger?: string;
  examen_officiel?: string;
  fichierBulletinAnnuel?: string;
  fichierBulletinSequentiel?: string;
  fichierBulletinTrimestriel?: string;
  fichierCarteScolaire?: string;
  fichierCertificatScolarite?: string;
  fichierRecuPayement?: string;
  genererbulletin?: boolean;
  idEtablissement?: number;
  idFiliere?: number;
  idNiveauEtude?: number;
  infos_apee?: string;
  infos_ce?: string;
  langue?: string;
  nomabreger?: string;
  nomclasse?: string;
  numclasse?: string;
  pourcentagevalidation?: number;
  professeurPrincipal?: string;
  serie_classe?: string;
  ssid_classe?: string;
  surveillant_general?: string;
  synchronise?: boolean;
  totaleleve?: number;
  version?: number;
  vhAnnuel?: number;
  vhHebdo?: number;
  vhSequence?: number;
  vhTrimestre?: number;
}
