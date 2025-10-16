import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'fileExtension',
  standalone: true 
})
export class FileExtensionPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    if (!value) return '';
    const parts = value.split('.');
    return parts.length > 1 ? parts.pop()!.toLowerCase() : '';
  }
}