import { Directive, ElementRef, HostListener, Input, OnChanges, Renderer2, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appProductCard]'
})
export class ProductCardDirective implements OnChanges {
  @Input() appProductCard: any;

  constructor(private el: ElementRef, private renderer: Renderer2) {
    this.setCardStyle('0 2px 8px rgba(0,0,0,0.15)');
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.setCardStyle('0 8px 24px rgba(0,0,0,0.25)');
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.setCardStyle('0 2px 8px rgba(0,0,0,0.15)');
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.setCardStyle('0 2px 8px rgba(0,0,0,0.15)');
  }

  private setCardStyle(shadow: string, borderColor: string = '#e0e0e0') {
    this.renderer.setStyle(this.el.nativeElement, 'border-radius', '16px');
    this.renderer.setStyle(this.el.nativeElement, 'box-shadow', shadow);
    this.renderer.setStyle(this.el.nativeElement, 'padding', '16px');
    this.renderer.setStyle(this.el.nativeElement, 'margin', '8px 0');
    this.renderer.setStyle(this.el.nativeElement, 'border', `2px solid ${borderColor}`);
  }
}
