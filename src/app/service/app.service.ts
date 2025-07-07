import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {GestionStock1utilisateurService} from "../../gs-api/src/services/gestion-stock-1utilisateur.service";
import {ChandePasswordDto} from "../../gs-api/src/models/chande-password-dto";
import {UtilisateurService} from "./utilisateur-service";

@Injectable({providedIn: 'root' })
export class AppService {
  constructor(private accountService: UtilisateurService) {}

  updatePassword(change: ChandePasswordDto): Observable<any> {
    return this.accountService.changePasswordUtilisateur(change);
  }
}
