/* tslint:disable */
import { IdMatriculeNomEleveDTO } from './id-matricule-nom-eleve-dto';
import { NotesEleveMatiereDTO } from './notes-eleve-matiere-dto';
import { MatiereSequencesNoteDTO } from './matiere-sequences-note-dto';
export interface EleveNoteWithSequenceDTO {
  eleves?: IdMatriculeNomEleveDTO;
  notesEleve?: Array<NotesEleveMatiereDTO>;
  sequencesNoteDTOList?: Array<MatiereSequencesNoteDTO>;
}
