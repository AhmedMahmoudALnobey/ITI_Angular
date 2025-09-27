import { Component, inject } from '@angular/core';
import { UserService } from '../../service/user-service';
import { Iuser } from '../../Models/iuser';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-template-driven-form-signup',
  imports: [FormsModule, CommonModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class signup {
  userService = inject(UserService);

  userProp: Iuser = {} as Iuser;

  constructor(private router: Router) {}

  addUser() {
    this.userService.addNewUser(this.userProp).subscribe((data) => {
      this.router.navigate(['/login']);
      console.log(data);
    });
  }
}
