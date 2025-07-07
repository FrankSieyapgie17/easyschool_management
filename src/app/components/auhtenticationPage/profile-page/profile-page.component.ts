import {Component, OnInit} from '@angular/core';
import {PagetitleComponent} from "../../../config/pagetitle/pagetitle.component";
import {UtilisateurDto} from "../../../../gs-api/src/models/utilisateur-dto";
import {UtilisateurService} from "../../../service/utilisateur-service";
import {join} from "@angular/compiler-cli";

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [
    PagetitleComponent
  ],
  templateUrl: './profile-page.component.html',
  styleUrl: './profile-page.component.scss'
})
export class ProfilePageComponent implements OnInit{

  user: UtilisateurDto;

  constructor(private utilisateurService: UtilisateurService) {}

  ngOnInit(): void {
    this.getCurrentUser();
  }

  getCurrentUser(): void {
    this.utilisateurService.getCurrentUser().subscribe(
      (res) => {
        this.user = res;
      }
    );
  }

  getUserRolesLabels(): string {
    return this.user.roles ? this.user.roles.map(role => role.libelle).join(', ') : '';
  }

}
