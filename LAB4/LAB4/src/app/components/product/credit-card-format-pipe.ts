import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'creditCardFormat'
})
export class CreditCardFormatPipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return '';
    const groups = value.match(/.{1,4}/g);
    return groups ? groups.join(' - ') : value;
  }
}
