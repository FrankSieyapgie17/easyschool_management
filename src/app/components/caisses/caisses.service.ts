import {Injectable} from '@angular/core';
import {Observable} from "rxjs";
import {CaissesDTO} from "../../../gs-api/src/models/caisses-dto";
import {CaissesApiService} from "../../../gs-api/src/services";
import {CaissesCriteria} from "../../../gs-api/src/models/caisses-criteria";

@Injectable({
  providedIn: 'root'
})
export class CaissesService {

  constructor(
    private caisseService: CaissesApiService
  ) { }

  findOpenCaisse(idEtablissement: number): Observable<CaissesDTO> {
    return this.caisseService.findOpenCaisse(idEtablissement);
  }

  findAllCaisse(body: CaissesCriteria): Observable<Array<CaissesDTO>> {
    return this.caisseService.findAllCaisse(body);
  }
}
