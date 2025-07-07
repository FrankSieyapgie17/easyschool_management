import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../environments/environment";
import {Observable} from "rxjs";
import {UtilisateurDto} from "../gs-api/src/models/utilisateur-dto";
import {AuthentificationResponse} from "../gs-api/src/models/authentification-response";
import {AuthentificationRequest} from "../gs-api/src/models/authentification-request";

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  private apiUrl: string = `${environment.configs.backend}/gestion_stock_1/auth`;
  constructor(private http: HttpClient) { }

  authLogin(request: AuthentificationRequest): Observable<AuthentificationResponse> {
    return this.http.post<AuthentificationResponse>(`${this.apiUrl}/loginEtpassword`, request);
  }

  getCurrentUser(): Observable<UtilisateurDto> {
    return this.http.get<UtilisateurDto>(`${this.apiUrl}/user/getCurrentUserAuth`);
  }

  logout(): Observable<void> {
    return this.http.get<void>(`${this.apiUrl}/logout`);
  }
}
