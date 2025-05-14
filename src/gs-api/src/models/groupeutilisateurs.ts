/* tslint:disable */
import { Etablissements } from './etablissements';
export interface Groupeutilisateurs {
  access?: 'LEVEL_ADMINISTRATOR' | 'LEVEL_INTENDANTE' | 'LEVEL_STANDARD_USER' | 'LEVEL_CONSULTATION_NOTE' | 'LEVEL_CONSULTATION_ABSENCE' | 'LEVEL_CONSULTATION_NOTE_AND_ABSENCE' | 'LEVEL_SAISIE_ABSENCE' | 'LEVEL_SAISIE_ABSENCE_ELEVE' | 'LEVEL_SAISIE_NOTE' | 'LEVEL_SAISIE_NOTE_AND_ABSENCE' | 'LEVEL_SAISIE_INFOS_ELEVE' | 'LEVEL_MANAGE_PERSONNEL' | 'LEVEL_CAISSIERE' | 'LEVEL_PHOTOGRAPHE' | 'LEVEL_INSCRIPTION_ELEVE_SANS_MONTANT_MIN';
  etablissement?: Etablissements;
  id?: number;
  libelle?: string;
  login?: string;
  password?: string;
}
