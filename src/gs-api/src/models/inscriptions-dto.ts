/* tslint:disable */
import { ElevesDTO } from './eleves-dto';
export interface InscriptionsDTO {
  agent?: string;
  anneeacademique?: number;
  arrieres?: number;
  authorizeMontantMin?: boolean;
  autresFrais?: number;
  caisse?: number;
  cassocial?: boolean;
  cinquiemeTranche?: number;
  classe?: number;
  codebarre?: string;
  dateinscription?: string;
  deuxiemeTranche?: number;
  eleve?: ElevesDTO;
  etablissement?: number;
  id?: number;
  idLocal?: number;
  inscription?: number;
  modePaiement?: string;
  modifierInscriptionExistante?: boolean;
  montantExigible?: number;
  montantinscription?: number;
  netAPayer?: number;
  numinscription?: string;
  observation?: string;
  premiereTranche?: number;
  quatriemeTranche?: number;
  redoublant?: boolean;
  reduction?: number;
  reglement?: number;
  resteAPayer?: number;
  sixiemeTranche?: number;
  statut?: string;
  statuteleve?: string;
  totalAPayer?: number;
  troisiemeTranche?: number;
}
