import {Injectable, Pipe, PipeTransform} from '@angular/core';

@Pipe({
    name: 'timeTransform',
    standalone: true
})
@Injectable({
  providedIn: 'root'
})
export class TimeTransformPipe implements PipeTransform {
  transform(value: any): string {
    if (!value) {
      return '';
    }
    let heure = value[0];
    let minute = value[1];
    if (value[0] < 10) {
      heure = '0' + value[0];
    }
    if (value[1] < 10) {
      minute = '0' + value[1];
    }
    return heure + ':' + minute;

  }
}
