import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {UtilisateursClassesApiService} from "../../gs-api/src/services/utilisateurs-classes-api.service";
import {UtilisateurApiService} from "../../gs-api/src/services/utilisateur-api.service";
import {UtilisateurCriteria} from "../../gs-api/src/models/utilisateur-criteria";
import {UtilisateursClassesCriteria} from "../../gs-api/src/models/utilisateurs-classes-criteria";
import {UtilisateursClassesDTO} from "../../gs-api/src/models/utilisateurs-classes-dto";

@Injectable({
  providedIn: 'root'
})
export class UtilisateurService {

  constructor(private utilisateurService: UtilisateurApiService,
              private utilisateurClasseService: UtilisateursClassesApiService) {
  }

  save(params: UtilisateurApiService.SaveParams) {
    return this.utilisateurService.save(params);
  }

  update(params: UtilisateurApiService.UpdateParams) {
    return this.utilisateurService.update(params);
  }

  findAll(body?: UtilisateurCriteria) {
    return this.utilisateurService.findAll(body);
  }
  updateAccontInfo(params: UtilisateurApiService.UpdateAccontInfoParams) {
    return this.utilisateurService.updateAccontInfo(params);
  }

  existsLogin(login: string) {
    return this.utilisateurService.existsByLogin(login);
  }

  getCurrentUser() {
    return this.utilisateurService.getCurrentUser();
  }

  findAllEtablissementsOfUser(idUser: number) {
    return this.utilisateurService.findAllEtablissementsOfUser(idUser);
  }

  assignClasseToUser(params: UtilisateursClassesApiService.CreateParams): Observable<string> {
    return this.utilisateurClasseService.create(params);
  }

  findAllAssignedClasses(body?: UtilisateursClassesCriteria): Observable<UtilisateursClassesDTO[]> {
    return this.utilisateurClasseService.findAll(body);
  }
}
