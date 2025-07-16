/* tslint:disable */
import { CategorieDto } from './categorie-dto';
import { Marque } from './marque';
export interface ProduitsDto {
  actif?: boolean;
  categorieDto?: CategorieDto;
  categorieId?: number;
  code?: string;
  dateCreation?: string;
  dateDernierMod?: string;
  description?: string;
  id?: number;
  image?: string;
  marque?: Marque;
  marqueId?: number;
  extension?: string;
  byteImage?: Array<ArrayBuffer>;
  nom?: string;
  prixAchat?: number;
  prixUnitaire?: number;
  quantite?: number;
  quantiteSeuil?: number;
}
