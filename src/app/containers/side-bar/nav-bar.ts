import {signal} from "@angular/core";
import {MenuItem} from "./sidebar";


export const MenuItems = signal<MenuItem[]>([
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: 'fas fa-gauge',
      route: '/dashboard'
    },
    {
      id: 'vente',
      label: 'Ventes',
      icon: 'fas fa-cart-shopping',
      children: [
        { id: 'venteList', label: 'Liste des Ventes', icon: 'fa-regular fa-cart-plus', route: '/vente/liste_ventes' },
        { id: 'ventes', label: 'Nouvelle Vente', icon: 'fa-solid fa-plus', route: '/vente/vente_produit' },
        { id: 'rapport', label: 'Rapports Ventes', icon: 'fas fa-chart-bar', route: '/ventes/rapports' }
      ]
    },
    {
      id: 'produits',
      label: 'Produits',
      icon: 'fas fa-boxes-stacked',
      children: [
        { id: 'listProd', label: 'Liste Produits', icon: 'fas fa-list', route: '/vente/listProd' },
        { id: 'ajoutProd', label: 'Ajouter Produit', icon: 'fas fa-plus', route: '/vente/ajoutProd' }
      ]
    },
    {
      id: 'categorie',
      label: 'Catégories & Marques',
      icon: 'fas fa-tags',
      children: [
        { id: 'categorylist', label: 'Liste Catégories', icon: 'fas fa-list', route: '/vente/categorylist' },
        { id: 'addcategory', label: 'Ajouter Catégorie', icon: 'fas fa-plus', route: '/vente/addcategory' },
        { id: 'marquelist', label: 'Liste Marques', icon: 'fas fa-list', route: '/vente/marqueList' },
      ]
    },
    {
      id: 'employes',
      label: 'Employés & Contrats',
      icon: 'fas fa-users',
      children: [
        { id: 'employes-list', label: 'Liste Employés', icon: 'fas fa-user-tie', route: '/rh/employe/liste' },
        { id: 'contrats', label: 'Contrats', icon: 'fas fa-file-contract', route: '/rh/contrat/liste' }
      ]
    },
    {
      id: 'clients',
      label: 'Clients',
      icon: 'fas fa-users',
      children: [
        { id: 'clients-list', label: 'Liste Clients', icon: 'fas fa-users', route: '/client/clientlist' },
        //{ id: 'nouveau-client', label: 'Nouveau Client', icon: 'fas fa-user-plus', route: '/client/addClient' },
        { id: 'analyse', label: 'Analyses Clients', icon: 'fas fa-chart-pie', route: '/clients/analyses' }
      ]
    },
    {
      id: 'stocks',
      label: 'Stocks',
      icon: 'fas fa-warehouse',
      children: [
        { id: 'inventaire', label: 'Inventaire', icon: 'fas fa-clipboard-list', route: '/stock/inventaire' },
        { id: 'mouvements', label: 'Mouvements', icon: 'fas fa-exchange-alt', route: '/stock/stocklist' }
      ]
    },
    {
      id: 'fournisseurs',
      label: 'Fournisseurs & Livraisons',
      icon: 'fas fa-truck',
      children: [
        { id: 'fournisseurs-list', label: 'Liste Fournisseurs', icon: 'fas fa-industry', route: '/fournisseur/liste' },
        { id: 'livraisons', label: 'Livraisons', icon: 'fas fa-shipping-fast', route: '/fournisseur/livraisons' },
        //{ id: 'new-fournisseur', label: 'Nouveau Fournisseur', icon: 'fas fa-plus', route: '/fournisseur/new' },
        { id: 'rapport-fournisseur', label: 'Rapports Fournisseurs', icon: 'fas fa-chart-line', route: '/fournisseur/rapports' }
      ]
    }
  ]);

export const PagesItems = signal<MenuItem[]>([
  {
    id: 'profile',
    label: 'Profil',
    icon: 'fas fa-user-circle',
    route: 'other/profil'
  },
  {
    id: 'infos',
    label: 'Informations',
    icon: 'fas fa-info-circle',
    route: '/informations'
  },
  {
    id: 'contact',
    label: 'Contact',
    icon: 'fas fa-envelope',
    route: '/contact'
  }
]);

export const AuthItems = signal<MenuItem[]>([
  {
    id: 'utilisateurs',
    label: 'Utilisateurs',
    icon: 'fas fa-users-cog',
    route: 'other/utilisateurs'
  },
  // {
  //   id: 'register',
  //   label: 'Inscription',
  //   icon: 'fas fa-user-plus',
  //   route: 'other/inscription'
  // },
  {
    id: 'logout',
    label: 'Déconnexion',
    icon: 'fas fa-sign-out-alt',
    route: '/deconnexion'
  }
]);
