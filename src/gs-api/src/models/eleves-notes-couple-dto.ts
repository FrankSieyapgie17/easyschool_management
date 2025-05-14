/* tslint:disable */
import { Eleves } from './eleves';
import { SequencesNoteDTO } from './sequences-note-dto';
export interface ElevesNotesCoupleDTO {
  eleves?: Eleves;
  sequencesNoteDTOList?: Array<SequencesNoteDTO>;
}
