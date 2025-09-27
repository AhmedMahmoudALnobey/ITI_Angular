import { Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appImgstyle]'
})
export class Imgstyle {

  constructor(public elem:ElementRef) { 
    this.elem.nativeElement.style
  }

}
