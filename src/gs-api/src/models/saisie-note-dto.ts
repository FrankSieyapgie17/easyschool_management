/* tslint:disable */
import { MatriculeNoteDTO } from './matricule-note-dto';
export interface SaisieNoteDTO {
  classe?: number;
  devoir?: string;
  etablissement?: number;
  langue?: string;
  matiere?: number;
  matriculeNotes?: Array<MatriculeNoteDTO>;
  profile?: string;
  sequence?: number;
  trimestre?: number;
}
