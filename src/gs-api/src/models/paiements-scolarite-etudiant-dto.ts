/* tslint:disable */
import { ScolariteEtudiantsDTO } from './scolarite-etudiants-dto';
export interface PaiementsScolariteEtudiantDTO {
  bourse?: number;
  idAnneeAcademique?: number;
  idClasse?: number;
  idEleve?: number;
  idEtablissement?: number;
  modePaiement?: string;
  montantCumule?: number;
  montantTotal?: number;
  numeroTransaction?: string;
  reduction?: number;
  reglement?: number;
  resteAPayer?: number;
  scolariteEtudiantsDTOList?: Array<ScolariteEtudiantsDTO>;
}
