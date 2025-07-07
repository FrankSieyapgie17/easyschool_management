// inscription.component.ts avec gestion des fichiers
import {Component, OnInit} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from "@angular/forms";
import {NgClass} from "@angular/common";
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {RolesDto} from "../../../../gs-api/src/models/roles-dto";
import {UtilisateurDto} from "../../../../gs-api/src/models/utilisateur-dto";
import {RoleService} from "../../../../Services/role.service";
import {UtilisateurService} from "../../../service/utilisateur-service";
import {ToastManagerService} from "../../../service/toast-manager.service";

@Component({
  selector: 'app-inscription',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    NgClass
  ],
  templateUrl: './inscription.component.html',
  styleUrl: './inscription.component.scss'
})
export class InscriptionComponent implements OnInit {

  selectedFile: File | null = null;
  utilisateur: UtilisateurDto = {};
  roles: RolesDto[] = [];

  // Propriétés pour la force du mot de passe
  passwordStrength = 0;
  passwordStrengthLabel = '';
  passwordStrengthClass = '';

  utilisateurForm = this.fb.group({
    nom: ['', [Validators.required, Validators.minLength(2)]],
    login: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/)]],
    tel: [''],
    roles: [[]],
  });

  constructor(
    private fb: FormBuilder,
    private roleService: RoleService,
    public activeModal: NgbActiveModal,
    private utilisateurService: UtilisateurService
  ) {}

  ngOnInit(): void {
    this.loadRoles();

    // Optionnel: Écouter les changements en temps réel pour la validation
    this.utilisateurForm.valueChanges.subscribe(() => {
      // Force la réévaluation des classes CSS
    });
  }

  loadRoles(): void {
    this.roleService.getAllRoles().subscribe({
      next: (roles) => {
        this.roles = roles || [];
      },
      error: (error) => {
        console.error('Erreur lors du chargement des rôles:', error);
        this.roles = [];
      }
    });
  }

  // Gestion du changement de fichier
  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];

      // Validation du fichier
      const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
      const maxSize = 5 * 1024 * 1024; // 5MB

      if (!allowedTypes.includes(this.selectedFile.type)) {
        alert('Type de fichier non autorisé. Veuillez sélectionner une image (JPEG, PNG, GIF, WebP).');
        this.selectedFile = null;
        input.value = '';
        return;
      }

      if (this.selectedFile.size > maxSize) {
        alert('La taille du fichier dépasse 5MB. Veuillez choisir un fichier plus petit.');
        this.selectedFile = null;
        input.value = '';
        return;
      }
    } else {
      this.selectedFile = null;
    }
  }

  savedUser(): UtilisateurDto {
    return {
      ...this.utilisateur,
      nom: this.utilisateurForm.value.nom,
      login: this.utilisateurForm.value.login,
      email: this.utilisateurForm.value.email,
      tel: this.utilisateurForm.value.tel,
      password: this.utilisateurForm.value.password,
      roles: this.utilisateurForm.value.roles
    };
  }

  onSubmit(): void {
    if (this.utilisateurForm.valid) {
      const formData = this.savedUser();
      this.createUser(formData);

      // TODO: envoyer formData vers le backend via service
      console.log('Formulaire envoyé', formData);
      console.log('Fichier sélectionné', this.selectedFile);

      // Fermer le modal avec succès
      this.activeModal.close('success-client');
    } else {
      // Marquer tous les champs comme touchés pour afficher les erreurs
      this.utilisateurForm.markAllAsTouched();
    }
  }

  createUser(userData: UtilisateurDto) {
    this.utilisateurService.save(userData).subscribe({
      next: (response ) => {
        this.activeModal.close('');
        ToastManagerService.toastSuccess("Utilisateur enregistré avec succès");
      },
      error: (err) => {
        ToastManagerService.toastError(err.error.errors);
        ToastManagerService.toastError("Erreur lors de l'enregistrement de cet utilisateur");
        console.error("Erreur lors de l'enregistrement de cet utilisateur", err);
      }
    })
  }

  dismissModal(): void {
    this.activeModal.dismiss();
  }

  evaluatePasswordStrength(password: string): void {
    let score = 0;

    if (!password) {
      this.passwordStrength = 0;
      this.passwordStrengthLabel = '';
      this.passwordStrengthClass = '';
      return;
    }

    if (password.length >= 6) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    this.passwordStrength = (score / 5) * 100;

    if (score <= 2) {
      this.passwordStrengthLabel = 'Très faible';
      this.passwordStrengthClass = 'bg-danger';
    } else if (score === 3) {
      this.passwordStrengthLabel = 'Faible';
      this.passwordStrengthClass = 'bg-warning';
    } else if (score === 4) {
      this.passwordStrengthLabel = 'Moyen';
      this.passwordStrengthClass = 'bg-info';
    } else if (score === 5) {
      this.passwordStrengthLabel = 'Fort';
      this.passwordStrengthClass = 'bg-success';
    }
  }

  // Méthodes utilitaires pour les templates
  isFieldValid(fieldName: string): boolean {
    const field = this.utilisateurForm.get(fieldName);
    return field ? field.touched && field.valid : false;
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.utilisateurForm.get(fieldName);
    return field ? field.touched && field.invalid : false;
  }

}
