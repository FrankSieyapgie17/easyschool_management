/* tslint:disable */
import { NgModule, ModuleWithProviders } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { ApiConfiguration, ApiConfigurationInterface } from './api-configuration';

import { AbsencesElevesApiService } from './services/absences-eleves-api.service';
import { AccountApiService } from './services/account-api.service';
import { ElevesNotesApiService } from './services/eleves-notes-api.service';
import { AnneeAcademiqueApiService } from './services/annee-academique-api.service';
import { AppreciationsNotesApiService } from './services/appreciations-notes-api.service';
import { AssiduitePersonnelService } from './services/assiduite-personnel.service';
import { AuthenticationApiService } from './services/authentication-api.service';
import { CahierDeTexteService } from './services/cahier-de-texte.service';
import { CaissesApiService } from './services/caisses-api.service';
import { ChapitreService } from './services/chapitre.service';
import { CheckSaisieApiService } from './services/check-saisie-api.service';
import { ClassesApiService } from './services/classes-api.service';
import { CyclesApiService } from './services/cycles-api.service';
import { DisciplinesApiService } from './services/disciplines-api.service';
import { ElevesApiService } from './services/eleves-api.service';
import { EnseignantMatiereApiService } from './services/enseignant-matiere-api.service';
import { EtablissementApiService } from './services/etablissement-api.service';
import { FamilleMatieresApiService } from './services/famille-matieres-api.service';
import { FilieresApiService } from './services/filieres-api.service';
import { FraisScolariteApiService } from './services/frais-scolarite-api.service';
import { GroupeMatieresApiService } from './services/groupe-matieres-api.service';
import { GroupeUtilisateurApiService } from './services/groupe-utilisateur-api.service';
import { InscriptionsApiService } from './services/inscriptions-api.service';
import { LigneTransportsApiService } from './services/ligne-transports-api.service';
import { MatieresApiService } from './services/matieres-api.service';
import { MentionsApiService } from './services/mentions-api.service';
import { ModepayementsApiService } from './services/modepayements-api.service';
import { MotifsExclusionsApiService } from './services/motifs-exclusions-api.service';
import { NiveauEtudesApiService } from './services/niveau-etudes-api.service';
import { SaisieNoteApiService } from './services/saisie-note-api.service';
import { NoteApiService } from './services/note-api.service';
import { NotesAnnuellesV2ApiService } from './services/notes-annuelles-v2api.service';
import { PaiementScolariteApiService } from './services/paiement-scolarite-api.service';
import { PeriodeSaisiesApiService } from './services/periode-saisies-api.service';
import { PersonnelsApiService } from './services/personnels-api.service';
import { PersonnelsProfileApiService } from './services/personnels-profile-api.service';
import { PointagePersonnelApiService } from './services/pointage-personnel-api.service';
import { RubriquesApiService } from './services/rubriques-api.service';
import { SaisieAbsenceApiService } from './services/saisie-absence-api.service';
import { SaisieNoteCongoApiService } from './services/saisie-note-congo-api.service';
import { SantionsApiService } from './services/santions-api.service';
import { ScolariteEtudiantApiService } from './services/scolarite-etudiant-api.service';
import { SequencesApiService } from './services/sequences-api.service';
import { SeriesApiService } from './services/series-api.service';
import { TrimestresApiService } from './services/trimestres-api.service';
import { UtilisateurApiService } from './services/utilisateur-api.service';
import { UtilisateursClassesApiService } from './services/utilisateurs-classes-api.service';

/**
 * Provider for all Api services, plus ApiConfiguration
 */
@NgModule({
  imports: [
    HttpClientModule
  ],
  exports: [
    HttpClientModule
  ],
  declarations: [],
  providers: [
    ApiConfiguration,
    AbsencesElevesApiService,
    AccountApiService,
    ElevesNotesApiService,
    AnneeAcademiqueApiService,
    AppreciationsNotesApiService,
    AssiduitePersonnelService,
    AuthenticationApiService,
    CahierDeTexteService,
    CaissesApiService,
    ChapitreService,
    CheckSaisieApiService,
    ClassesApiService,
    CyclesApiService,
    DisciplinesApiService,
    ElevesApiService,
    EnseignantMatiereApiService,
    EtablissementApiService,
    FamilleMatieresApiService,
    FilieresApiService,
    FraisScolariteApiService,
    GroupeMatieresApiService,
    GroupeUtilisateurApiService,
    InscriptionsApiService,
    LigneTransportsApiService,
    MatieresApiService,
    MentionsApiService,
    ModepayementsApiService,
    MotifsExclusionsApiService,
    NiveauEtudesApiService,
    SaisieNoteApiService,
    NoteApiService,
    NotesAnnuellesV2ApiService,
    PaiementScolariteApiService,
    PeriodeSaisiesApiService,
    PersonnelsApiService,
    PersonnelsProfileApiService,
    PointagePersonnelApiService,
    RubriquesApiService,
    SaisieAbsenceApiService,
    SaisieNoteCongoApiService,
    SantionsApiService,
    ScolariteEtudiantApiService,
    SequencesApiService,
    SeriesApiService,
    TrimestresApiService,
    UtilisateurApiService,
    UtilisateursClassesApiService
  ],
})
export class ApiModule {
  static forRoot(customParams: ApiConfigurationInterface): ModuleWithProviders<ApiModule> {
    return {
      ngModule: ApiModule,
      providers: [
        {
          provide: ApiConfiguration,
          useValue: {rootUrl: customParams.rootUrl}
        }
      ]
    }
  }
}
