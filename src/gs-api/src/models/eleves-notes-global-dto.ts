/* tslint:disable */
import { ElevesNotesDTO } from './eleves-notes-dto';
import { CheckControlDTO } from './check-control-dto';
export interface ElevesNotesGlobalDTO {
  elevesNotesDTO?: Array<ElevesNotesDTO>;
  nbNotesSaisie?: number;
  noteTotalMatiere?: number;
  result?: CheckControlDTO;
}
