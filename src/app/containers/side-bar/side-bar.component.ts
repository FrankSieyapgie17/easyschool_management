import {Component, OnInit} from '@angular/core';
import {EventManager} from "../../service/event-manager.service";
import {RouterLink} from "@angular/router";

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

}
