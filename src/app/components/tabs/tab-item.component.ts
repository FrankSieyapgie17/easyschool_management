import {
  Component,
  OnInit,
  Input,
  ContentChild, Output, EventEmitter,
} from '@angular/core';
import { TabLabelComponent } from './tab-label.component';
import { TabBodyComponent } from './tab-body.component';

@Component({
    selector: 'app-tab-item',
    template: '<ng-content (click)="chooseItemInTaB()"></ng-content>',
    standalone: true,
})
export class TabItemComponent implements OnInit {
  @Input()
  label: string;

  @Input()
  isActive: boolean;

  @ContentChild(TabBodyComponent)
  bodyComponent: TabBodyComponent;

  @ContentChild(TabLabelComponent)
  labelComponent: TabLabelComponent;
  @Output() selectItem = new EventEmitter();

  constructor() {}

  ngOnInit(): void {}

  chooseItemInTaB() {
    this.selectItem.emit();
  }
}
