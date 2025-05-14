import {Component, Inject, OnInit, PLATFORM_ID} from '@angular/core';
import {RouterOutlet} from '@angular/router';

import {NgHttpLoaderModule, Spinkit} from 'ng-http-loader';

@Component({
  selector: 'body',
  template: `
    <ng-http-loader [backdrop]="true" [backgroundColor]="'#63c2de'"
                    [opacity]="'.6'" [backdropBackgroundColor]="'#000'" [spinner]="spinkit.skWave">
    </ng-http-loader>
    <router-outlet></router-outlet>`,
  providers: [],
  standalone: true,
  imports: [
    RouterOutlet,
    NgHttpLoaderModule
  ]
})
export class AppComponent implements OnInit {

  public spinkit = Spinkit;

  constructor(
    // private swUpdate: SwUpdate,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
  }

  ngOnInit() {
    // if (this.swUpdate.isEnabled) {
      // this.swUpdate.versionUpdates.subscribe(() => {
      //   this.swUpdate.activateUpdate().then(() => {
      //     if (isPlatformBrowser(this.platformId)) {
      //       window.location.reload();
      //     }
      //   });
      // });
    // }
  }

  click() {
    alert('touched');
  }
}
