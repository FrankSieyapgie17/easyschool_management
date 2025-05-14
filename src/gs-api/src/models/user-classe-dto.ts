/* tslint:disable */
import { Classes } from './classes';
import { Matieres } from './matieres';
import { Personnels } from './personnels';
import { Trimestres } from './trimestres';
import { Utilisateurs } from './utilisateurs';
export interface UserClasseDTO {
  classes?: Array<Classes>;
  matieres?: Array<Matieres>;
  personnel?: Personnels;
  trimestre?: Trimestres;
  utilisateur?: Utilisateurs;
}
