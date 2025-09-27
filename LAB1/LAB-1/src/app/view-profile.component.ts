import { Component } from '@angular/core';

@Component({
  selector: 'app-view-profile',
  standalone: true,
  template: `<h2>View Profile</h2><p>Name: John Doe<br>Email: john.doe@example.com<br>Role: User<br>(Static data example)</p>`
})
export class ViewProfileComponent {}
