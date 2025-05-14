/* tslint:disable */
export interface SantionsDTO {
  avertissement_conduite?: boolean;
  blame_conduite?: boolean;
  etablissement?: number;
  exclusion_definitive?: boolean;
  id?: number;
  is_3_jours_exclusion?: boolean;
  is_5_jours_exclusion?: boolean;
  is_8_jours_exclusion?: boolean;
  observation?: string;
  valuemax?: number;
  valuemin?: number;
}
