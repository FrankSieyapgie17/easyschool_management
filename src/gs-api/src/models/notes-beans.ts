/* tslint:disable */
import { AuthentificationBean } from './authentification-bean';
import { NotesInfoBean } from './notes-info-bean';
export interface NotesBeans {
  anneescolaire?: number;
  authentificationBean?: AuthentificationBean;
  idsLocalNonSynchronise?: Array<number>;
  langue?: string;
  libelleNote?: string;
  libelleSequence?: string;
  libelleTrimestre?: string;
  maxResult?: number;
  notesInfoBeanList?: Array<NotesInfoBean>;
  ssid_classe?: string;
  ssid_matiere?: string;
  ssid_personnel?: string;
  toSynchronise?: boolean;
}
