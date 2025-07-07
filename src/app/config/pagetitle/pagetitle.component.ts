import {ChangeDetectionStrategy, Component, Input} from '@angular/core';
import {TranslatePipe} from "@ngx-translate/core";
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-pagetitle',
  templateUrl: './pagetitle.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    TranslatePipe,
    RouterLink
  ],
  styleUrls: ['./pagetitle.component.scss']
})
export class PagetitleComponent {

  @Input() first: string = '';

  @Input() second: string = '';

  @Input() isActifFirst: boolean = false;

  @Input() isActifSecond: boolean = false;

  @Input() pagetitle: string = '';

}
