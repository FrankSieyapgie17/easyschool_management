/* tslint:disable */
import { ElevesDTO } from './eleves-dto';
import { NotesDto } from './notes-dto';
export interface NoteControlSaisieDto {
  annuel?: number;
  deuxieme_trimstre?: number;
  eleve?: ElevesDTO;
  notesDtoList?: Array<NotesDto>;
  premier_trimestre?: number;
  total?: number;
  troixieme_trimestre?: number;
}
