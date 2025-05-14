/* tslint:disable */
import { ClassesDTO } from './classes-dto';
import { SequencesDTO } from './sequences-dto';
import { TrimestreDTO } from './trimestre-dto';
export interface PeriodeSaisiesDTO {
  active?: boolean;
  agent?: string;
  classe?: ClassesDTO;
  datedebut?: string;
  datefin?: string;
  devoir?: string;
  etablissement?: number;
  id?: number;
  nature?: string;
  observation?: string;
  sequence?: SequencesDTO;
  trimestre?: TrimestreDTO;
  type?: string;
}
