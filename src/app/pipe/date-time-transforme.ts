import {Injectable, Pipe, PipeTransform} from '@angular/core';

@Pipe({
    name: 'dateTimeTransformPipe',
    standalone: true
})
@Injectable({
  providedIn: 'root'
})

export class DateTimeTransforme implements PipeTransform {
  transform(value: any): string {
    if (!value) {
      return '';
    }
    const annee = value[0];
    const mois = value[1] < 10 ? '0' + value[1] : value[1];
    const jour = value[2] < 10 ? '0' + value[2] : value[2];
    const heure = value[3] < 10 ? '0' + value[3] : value[3];
    const min = value[4] < 10 ? '0' + value[4] : value[4];
    const seconde = value[5] < 10 ? '0' + value[5] : value[5];
    return jour  + '/' + mois + '/' + annee + '      ' + heure + ':' + min + ':' + seconde;
  }

}
