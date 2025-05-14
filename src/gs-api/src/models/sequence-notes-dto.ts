/* tslint:disable */
import { MatriculeNotesCoupleDTO } from './matricule-notes-couple-dto';
export interface SequenceNotesDto {
  devoir?: string;
  libelleSequence?: string;
  matriculeNotesCoupleDTOList?: Array<MatriculeNotesCoupleDTO>;
  sequences?: number;
}
