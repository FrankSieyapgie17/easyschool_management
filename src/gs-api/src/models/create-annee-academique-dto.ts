/* tslint:disable */
import { EtablissementDTO } from './etablissement-dto';
import { CreateAnneeAcademiqueTrimestreDTO } from './create-annee-academique-trimestre-dto';
export interface CreateAnneeAcademiqueDTO {
  active?: boolean;
  codeabreger?: string;
  convertDatedebut?: string;
  convertDatefin?: string;
  datecloture?: string;
  datedebut?: string;
  datedebutText?: string;
  datefin?: string;
  datefinText?: string;
  etablissement?: EtablissementDTO;
  indice?: number;
  libelleanneeacademique?: string;
  nombresequencemax?: number;
  objectif?: string;
  trimestres?: Array<CreateAnneeAcademiqueTrimestreDTO>;
}
