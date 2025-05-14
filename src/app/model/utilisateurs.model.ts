export interface IUtilisateursModel {
  id?: number;
  login?: string;
  email?: string;
  nomComplet?: string;
  telephone?: string;
  dateExpication?: string;
  activated?: boolean;
  saisieNoteEleve?: string;
}

export class UtilisateursModel implements IUtilisateursModel {
  constructor(
    public id?: number,
    public login?: string,
    public email?: string,
    public nomComplet?: string,
    public telephone?: string,
    public dateExpication?: string,
    public activated?: boolean,
    public saisieNoteEleve?: string,
  ) {}
}
