import {Injectable, Pipe, PipeTransform} from '@angular/core';
import {DatePipe} from '@angular/common';

@Pipe({
    name: 'dateTransform',
    standalone: true
})
@Injectable({
  providedIn: 'root'
})

export class DateTransformPipe implements PipeTransform {
  constructor(private datepipe: DatePipe) {
  }
  transform(value: any): string {
    if (!value) {
      return '';
    }
    const annee = value[0];
    const mois = value[1] < 10 ? '0' + value[1] : value[1];
    const jour = value[2] < 10 ? '0' + value[2] : value[2];
    return jour  + '/' + mois + '/' + annee;
  }

}
