import {
  Component,
  ContentChildren,
  QueryList,
  AfterContentInit,
  AfterContentChecked,
} from '@angular/core';
import { TabItemComponent } from './tab-item.component';
import { Observable } from 'rxjs';
import { startWith, map,delay } from 'rxjs/operators';
import { NgTemplateOutlet, AsyncPipe } from '@angular/common';

@Component({
    selector: 'app-tabs',
    template: `
    <div class="tabs-header nav nav-tabs mb-3">
      @for (item of tabItems$ | async; track item) {
        <div
          class="tab-label nav-item"
          (click)="selectTab(item)"
          [class.active]="activeTab === item"
          >
          @if (item.labelComponent) {
            <ng-container *ngTemplateOutlet="item.labelComponent.labelContent">
            </ng-container>
          }
          @if (!item.labelComponent) {
            {{ item.label }}
          }
        </div>
      }
    </div>
    <div class="tabs-body tab-pane fade show">
      @if (activeTab && activeTab.bodyComponent) {
        <ng-container *ngTemplateOutlet="activeTab.bodyComponent.bodyContent">
        </ng-container>
      }
    </div>
    `,
    styles: [
        `
      .tabs-header {
        display: flex;
        cursor: pointer;
      }
      .active {
        color: red;
        border-bottom: 2px solid red;
      }

      .tab-label {
        padding: 10px;
        margin: 0 10px;
      }
    `,
    ],
    standalone: true,
    imports: [NgTemplateOutlet, AsyncPipe],
})
export class TabsComponent implements AfterContentInit, AfterContentChecked {
  @ContentChildren(TabItemComponent)
  tabs: QueryList<TabItemComponent>;

  tabItems$: Observable<TabItemComponent[]>;

  activeTab: TabItemComponent;


  constructor() {}

  ngAfterContentInit(): void {
    this.tabItems$ = this.tabs.changes
      .pipe(startWith(''))
      .pipe(delay(0))
      .pipe(map(() => this.tabs.toArray()));
  }

  ngAfterContentChecked() {
    // choose the default tab
    // we need to wait for a next VM turn,
    // because Tab item content, will not be initialized yet
    if (!this.activeTab) {
      Promise.resolve().then(() => {
        this.activeTab = this.tabs.first;
      });
    }
  }

  selectTab(tabItem: TabItemComponent) {
    if (this.activeTab === tabItem) {
      return;
    }

    if (this.activeTab) {
      this.activeTab.isActive = false;

    }

    this.activeTab = tabItem;

    tabItem.isActive = true;
  }
}
