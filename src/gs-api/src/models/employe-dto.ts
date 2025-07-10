import {RolesDto} from "./roles-dto";

export interface EmployeDto{
  id?: number;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  roleId?: number;
  numeroMatricule?: string;
  statut?: 'ACTIF' | 'INACTIF' | 'SUSPENDU' | 'DEMISSIONNAIRE';
  dateCreation?: string;
  dateModification?: string;
  role?: RolesDto;
}


