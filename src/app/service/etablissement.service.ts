import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {EtablissementApiService} from "../../gs-api/src/services/etablissement-api.service";
import {EtablissementDTO} from "../../gs-api/src/models/etablissement-dto";


@Injectable({providedIn: 'root'})
export class EtablissementService {
  constructor(private etablissementsService: EtablissementApiService) {}

  getAllEtablissements(): Observable<EtablissementDTO[]> {
    return this.etablissementsService.findAll();
  }

  getOneEtablissements(id: number): Observable<EtablissementDTO> {
    return this.etablissementsService.findById(id);
  }
}
