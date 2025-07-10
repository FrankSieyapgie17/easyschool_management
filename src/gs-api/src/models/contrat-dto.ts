import {EmployeDto} from "./employe-dto";

export interface ContratDto{
  id?: number;
  numeroContrat?: string;
  salaire?: number;
  dateDebut?: string; // Format ISO string: 'YYYY-MM-DD'
  dateFin?: string;
  dureeMois?: number;
  employeId?: number;
  typeContrat?: TypeContrat;
  renouvelleDepuisContratId?: number;
  dateCreation?: string; // Format ISO string: 'YYYY-MM-DDTHH:mm:ss'
  dateModification?: string;
  employe?: EmployeDto;
}

export enum TypeContrat {
  CDI = 'CDI',
  CDD = 'CDD',
  STAGE = 'STAGE',
  FREELANCE = 'FREELANCE',
  CONSULTATION = 'CONSULTATION'
}

export enum StatutContrat {
  EN_ATTENTE = 'EN_ATTENTE',           // Contrat en attente de validation
  ACTIF = 'ACTIF',                     // Contrat actuellement actif
  EXPIRE = 'EXPIRE',                   // Contrat arrivé à expiration
  RESILIE = 'RESILIE',                 // Contrat résilié avant terme
  RENOUVELE = 'RENOUVELE'              // Contrat qui a été renouvelé
}

export interface ActivateEmployeeRequest {
  salaire: number;        // Salaire proposé
  dureeMois: number;      // Durée du contrat en mois
  poste: string;          // Intitulé du poste
  typeContrat: string;    // Type de contrat sous forme de string
  message?: string;       // Message optionnel pour l'employé
}

export interface RenewContratRequest {
  nouveauSalaire: number;  // Nouveau salaire proposé
  nouveauDuree: number;    // Nouvelle durée en mois
  message?: string;        // Message optionnel pour l'employé
}
