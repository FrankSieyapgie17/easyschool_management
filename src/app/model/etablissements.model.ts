export interface IEtablissementsModel {
  id?: number;
  nometablissement?: string;
  codeAbreger?: string;
  responsable?: string;
}

export class EtablissementsModel implements IEtablissementsModel{
  constructor(
    public id?: number,
    public nometablissement?: string,
    public codeAbreger?: string,
    public responsable?: string,
  ) {}
}
