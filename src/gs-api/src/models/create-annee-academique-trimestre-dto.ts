/* tslint:disable */
import { CreateAnneeAcademiqueSequenceDTO } from './create-annee-academique-sequence-dto';
export interface CreateAnneeAcademiqueTrimestreDTO {
  datedebut?: string;
  datefin?: string;
  libelle?: string;
  nombresequence?: number;
  numerotrimestre?: number;
  sequences?: Array<CreateAnneeAcademiqueSequenceDTO>;
}
