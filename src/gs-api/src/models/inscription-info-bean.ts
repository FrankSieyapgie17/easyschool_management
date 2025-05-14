/* tslint:disable */
import { ActionResultBean } from './action-result-bean';
export interface InscriptionInfoBean {
  actionResultBean?: ActionResultBean;
  arrieres?: number;
  autresFrais?: number;
  boursescolaire?: number;
  cassocial?: boolean;
  codebarre?: string;
  dateinscriptiontext?: string;
  echeanceMoratoiretext?: string;
  echeancePayementtext?: string;
  idLocal?: number;
  internallyDisplaced?: boolean;
  montantinscription?: number;
  netAPayer?: number;
  nomAgent?: string;
  numinscription?: string;
  observation?: string;
  redoublant?: boolean;
  reduction?: number;
  reglement?: number;
  reglementTransport?: number;
  resteAPayer?: number;
  soldeTransport?: number;
  ssid_caisse?: string;
  ssid_classe?: string;
  ssid_eleve?: string;
  ssid_inscription?: string;
  statut?: string;
  statuteleve?: string;
  synchronise?: boolean;
  totalAPayer?: number;
  totalTransport?: number;
  usernameAgent?: string;
  version?: number;
}
