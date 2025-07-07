import {Injectable} from '@angular/core';
import {GestionStock1utilisateurService} from "../../gs-api/src/services/gestion-stock-1utilisateur.service";
import {UtilisateurDto} from "../../gs-api/src/models/utilisateur-dto";
import {GestionStock1authService} from "../../gs-api/src/services/gestion-stock-1auth.service";
import {HttpClient} from "@angular/common/http";
import {environment} from "../../environments/environment";
import {Observable} from "rxjs";
import {ChandePasswordDto} from "../../gs-api/src/models/chande-password-dto";
import {UtilisateurRoleDto} from "../../gs-api/src/models/utilisateur-role-dto";

@Injectable({
  providedIn: 'root'
})
export class UtilisateurService {

  private apiUrl: string = `${environment.configs.backend}/gestion_stock_1/utilisateur`;
  constructor(private utilisateurService: GestionStock1utilisateurService,
              private http: HttpClient) {}

  save(dto: UtilisateurDto) {
    return this.utilisateurService.creerUser(dto);
  }

  /*existsLogin(login: string) {
    return this.utilisateurService.(login);
  }

   */

  getCurrentUser() {
    return this.utilisateurService.getCurrentUser();
  }

  getAllUtilisateurs(): Observable<UtilisateurDto[]> {
    return this.http.get<UtilisateurDto[]>(`${this.apiUrl}/listeUtilisateur`);
  }

  getUtilisateurById(id: number): Observable<UtilisateurDto> {
    return this.http.get<UtilisateurDto>(`${this.apiUrl}/getIdUtilisateur/${id}`);
  }

  updateUtilisateur(utilisateur: UtilisateurDto): Observable<string> {
    return this.http.patch('/gestiondestock/v1/utilisateur/updateUtilisateur', utilisateur, {
      responseType: 'text'
    });
  }


  resetPassword(login: string): Observable<string> {
    return this.http.get(`${this.apiUrl}/resetPasswordUtilisateur/${login}`, { responseType: 'text' });
  }

  findByLogin(login: string): Observable<UtilisateurDto> {
    return this.http.get<UtilisateurDto>(`${this.apiUrl}/findByLoginUtilisateur/${login}`);
  }

  changePasswordUtilisateur(data: ChandePasswordDto): Observable<string> {
    return this.http.post<string>(`${this.apiUrl}/changePasswordUtilisateur`, data);}

}
