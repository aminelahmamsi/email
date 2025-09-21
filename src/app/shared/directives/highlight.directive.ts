
import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true 
})
export class HighlightDirective {
  
  constructor(private el: ElementRef) { }

  @HostListener('focus') onFocus() {
    this.highlight('yellow');
  }

  @HostListener('blur') onBlur() {
    this.highlight('');
  }

  private highlight(color: string) {
    this.el.nativeElement.style.backgroundColor = color;
  }
}