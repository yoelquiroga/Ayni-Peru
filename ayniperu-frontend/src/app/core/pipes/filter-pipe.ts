import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filter',
  standalone: true
})
export class FilterPipe implements PipeTransform {
  transform(items: any[], estado: string): any[] {
    if (!items || !estado) {
      return items;
    }
    return items.filter(item => item.estado === estado);
  }
}