import {Component, signal} from '@angular/core';
import {RouterLink} from "@angular/router";
import {AuthItems, MenuItems, PagesItems} from "./nav-bar";

@Component({
  selector: 'app-side-bar',
  standalone: true,
  imports: [
    RouterLink
  ],
  templateUrl: './side-bar.component.html',
  styleUrl: './side-bar.component.scss'
})
export class SideBarComponent{

 private openMenus = signal<Set<string>>(new Set());

  menuItems = MenuItems;
  pagesItems= PagesItems;
  authItems = AuthItems;


  toggleMenu(menuId: string) {
    const currentOpenMenus = this.openMenus();
    const newOpenMenus = new Set(currentOpenMenus);

    if (newOpenMenus.has(menuId)) {
      newOpenMenus.delete(menuId);
    } else {
      newOpenMenus.add(menuId);
    }

    this.openMenus.set(newOpenMenus);
  }

  isMenuOpen(menuId: string): boolean {
    return this.openMenus().has(menuId);
  }

}

