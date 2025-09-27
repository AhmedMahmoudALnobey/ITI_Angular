import { Directive, ElementRef, HostListener, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[productCard]',
  standalone: true
})
export class ProductCardDirective implements OnChanges {
  constructor(private el: ElementRef) {
    this.setInitialStyles();
  }

  private setInitialStyles() {
    this.el.nativeElement.style.border = '1px solid #ddd';
    this.el.nativeElement.style.borderRadius = '8px';
    this.el.nativeElement.style.padding = '15px';
    this.el.nativeElement.style.margin = '10px';
    this.el.nativeElement.style.transition = 'all 0.3s ease';
    this.el.nativeElement.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
  }

  @HostListener('mouseenter')
  onMouseEnter() {
    this.el.nativeElement.style.boxShadow = '0 8px 16px rgba(0,0,0,0.2)';
    this.el.nativeElement.style.transform = 'translateY(-2px)';
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.el.nativeElement.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
    this.el.nativeElement.style.transform = 'translateY(0)';
  }

  ngOnChanges(changes: SimpleChanges) {
    this.setInitialStyles();
  }
} 