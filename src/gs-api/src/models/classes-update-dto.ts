/* tslint:disable */
export interface ClassesUpdateDTO {
  active?: boolean;
  ageMax?: number;
  appliquerAToutesLesClassesDeEtablissementPourLesFichiers?: boolean;
  appliquerAToutesLesClassesDeEtablissementPourLesHoraires?: boolean;
  censeur?: string;
  codeabreger?: string;
  examen_officiel?: string;
  fichierBulletinAnnuel?: string;
  fichierBulletinSequentiel?: string;
  fichierBulletinTrimestriel?: string;
  fichierCarteScolaire?: string;
  fichierCertificatScolarite?: string;
  fichierRecuPayement?: string;
  id?: number;
  idEtablissement?: number;
  idFiliere?: number;
  idNiveauEtude?: number;
  infos_apee?: string;
  infos_ce?: string;
  langue?: string;
  listeDesClassesAAppliquerPourLesFichiers?: Array<number>;
  listeDesClassesAAppliquerPourLesHoraires?: Array<number>;
  nomabreger?: string;
  nomclasse?: string;
  pourcentagevalidation?: number;
  professeurPrincipal?: string;
  serie_classe?: string;
  surveillant_general?: string;
  totaleleve?: number;
  vhAnnuel?: number;
  vhHebdo?: number;
  vhSequence?: number;
  vhTrimestre?: number;
}
