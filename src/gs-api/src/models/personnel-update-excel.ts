/* tslint:disable */
import { PersonnelExcellDto } from './personnel-excell-dto';
import { PersonnelListDTO } from './personnel-list-dto';
export interface PersonnelUpdateExcel {
  access_systeme?: boolean;
  active?: boolean;
  cni?: boolean;
  dateDecision?: boolean;
  dateNaissance?: boolean;
  date_1ere_prise_sce_admin?: boolean;
  date_1ere_prise_sce_etab?: boolean;
  diplome?: boolean;
  fonction?: boolean;
  formatDate?: string;
  grade?: boolean;
  idEtablissement?: number;
  lieuNaissance?: boolean;
  lieuPosteAnterieur?: boolean;
  login?: boolean;
  matiereDispense?: boolean;
  matricule?: boolean;
  noms?: boolean;
  numeroDecision?: boolean;
  personnelExcellDto?: PersonnelExcellDto;
  personnelListDTO?: PersonnelListDTO;
  postAnterieur?: boolean;
  qualite?: boolean;
  saisie_note?: boolean;
  sexe?: boolean;
  situationMat?: boolean;
  speciatlite?: boolean;
  telephone?: boolean;
}
