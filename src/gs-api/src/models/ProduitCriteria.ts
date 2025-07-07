import {MarqueDto} from "./marque-dto";
import {CategorieDto} from "./categorie-dto";

export interface ProduitCriteria {
  nom?: string;
  code?: string;
  marque?: MarqueDto;
  actif?: boolean;
  limite?: number;
  categorie?: CategorieDto;
  classement?: boolean;
  typeClassement?: string;
}
