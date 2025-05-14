export interface IEtablissementUtilisateursModel {
  id?: number;
  utilisateur?: number;
  etablissement?: number;
}

export class EtablissementUtilisateursModel implements IEtablissementUtilisateursModel{
 constructor(
   public id?: number,
   public utilisateur?: number,
   public etablissement?: number,
 ) {}
}
