/* tslint:disable */
import { Classes } from './classes';
import { Etablissements } from './etablissements';
import { FamilleMatieres } from './famille-matieres';
import { GroupeMatieres } from './groupe-matieres';
export interface Matieres {
  active?: boolean;
  activeText?: string;
  classe?: Classes;
  coefficient?: number;
  competence1?: string;
  competence2?: string;
  competence3?: string;
  enseignant?: string;
  etablissement?: Etablissements;
  famille?: FamilleMatieres;
  groupe?: GroupeMatieres;
  id?: number;
  idLocal?: number;
  nomabreger?: string;
  nomabregerAndClasse?: string;
  nomabregerAndCoefficient?: string;
  nomabregerAndTotal?: string;
  nommatiere?: string;
  noteeliminatoire?: number;
  nummatiere?: string;
  obligatoire?: boolean;
  obligatoireText?: string;
  passed?: boolean;
  passedText?: string;
  position?: number;
  ssid_matiere?: string;
  synchronise?: boolean;
  total?: number;
  version?: number;
  volumehorairehebdomadaire?: number;
}
