/* tslint:disable */
export interface MatiereCreateDTO {
  addMatiereInClasseSelected?: boolean;
  coefficient?: number;
  enseignant?: string;
  etablissement?: number;
  idClasse?: number;
  idFamilleMatiere?: number;
  idGroupe?: number;
  idOtherClasses?: Array<number>;
  nomabreger?: string;
  nommatiere?: string;
  noteeliminatoire?: number;
  obligatoire?: boolean;
  position?: number;
  selectedAllClassesOfEtablissement?: boolean;
  total?: number;
  volumehorairehebdomadaire?: number;
}
