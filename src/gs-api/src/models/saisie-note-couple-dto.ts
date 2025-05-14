/* tslint:disable */
import { SequenceNotesDto } from './sequence-notes-dto';
export interface SaisieNoteCoupleDTO {
  classe?: number;
  etablissement?: number;
  idTrimestre?: number;
  langue?: string;
  matiere?: number;
  noteComposition?: string;
  profile?: string;
  sequenceNotesDtoList?: Array<SequenceNotesDto>;
}
