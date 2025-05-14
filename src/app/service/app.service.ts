import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {AccountApiService} from "../../gs-api/src/services/account-api.service";
import {PersonnelsProfileApiService} from "../../gs-api/src/services/personnels-profile-api.service";
import {CheckControlDTO} from "../../gs-api/src/models/check-control-dto";
import {UpdatePersonnelDTO} from "../../gs-api/src/models/update-personnel-dto";

@Injectable({providedIn: 'root' })
export class AppService {
  constructor(private accountService: AccountApiService,
              private personnelsProfileService: PersonnelsProfileApiService,
  ) {}

  updatePassword(params: AccountApiService.UpdatePasswordParams): Observable<CheckControlDTO> {
    return this.accountService.updatePassword(params);
  }
  updateProfil(params: PersonnelsProfileApiService.UpdateProfileParams): Observable<UpdatePersonnelDTO> {
    return this.personnelsProfileService.updateProfile(params);
  }
}
