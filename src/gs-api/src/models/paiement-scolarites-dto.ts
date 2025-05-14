/* tslint:disable */
export interface PaiementScolaritesDTO {
  agent?: string;
  anneeAcademique?: number;
  caisse?: number;
  classe?: number;
  codebarre?: string;
  datePaiement?: string;
  dateSaisie?: string;
  detailsPayement?: string;
  eleve?: number;
  etablissement?: number;
  id?: number;
  idLocal?: number;
  modepayement?: string;
  montant?: number;
  montantlettre?: string;
  numBon?: string;
  numpaiement?: string;
  observation?: string;
  soldeEleve?: number;
  ssid_paiementscolarite?: string;
  synchronise?: boolean;
  typepayement?: string;
  usernameAgent?: string;
}
