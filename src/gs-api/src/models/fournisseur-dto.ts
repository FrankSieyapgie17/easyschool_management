/* tslint:disable */
import { ProduitsDto } from './produits-dto';
export interface FournisseurDto {
  actif?: boolean;
  adresse?: string;
  contact?: string;
  dateCreation?: string;
  dateDerniereMod?: string;
  email?: string;
  id?: number;
  montant?: number;
  produitId?: number;
  nomFour?: string;
  numTel?: string;
  prenom?: string;
  produitsDto?: ProduitsDto;
  ville?: string;
}
