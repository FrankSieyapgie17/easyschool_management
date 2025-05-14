/* tslint:disable */
import { ElevesNotesCoupleDTO } from './eleves-notes-couple-dto';
import { CheckControlDTO } from './check-control-dto';
export interface ElevesNotesGlobalCoupleDTO {
  elevesNotesCoupleDTOS?: Array<ElevesNotesCoupleDTO>;
  nbNotesSaisie?: number;
  noteTotalMatiere?: number;
  result?: CheckControlDTO;
}
