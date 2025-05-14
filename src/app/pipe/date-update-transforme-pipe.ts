import {Injectable, Pipe, PipeTransform} from '@angular/core';

@Pipe({
    name: 'dateTransformPipe',
    standalone: true
})
@Injectable({
  providedIn: 'root'
})

export class DateUpdateTransformPipePipe implements PipeTransform {
  transform(value: any): string {
    if (!value) {
      return '';
    }
    const annee = value[0];
    const mois = value[1] < 10 ? '0' + value[1] : value[1];
    const jour = value[2] < 10 ? '0' + value[2] : value[2];
    return annee + '-' + mois + '-' + jour;
  }

}
