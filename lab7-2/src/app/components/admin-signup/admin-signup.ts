import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../service/user-service';
import { Iuser } from '../../Models/iuser';

@Component({
  selector: 'app-admin-signup',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './admin-signup.html',
  styleUrls: ['./admin-signup.css']
})
export class AdminSignupComponent {
  newUser: Iuser = {
    // id: '',
    fname: '',
    email: '',
    password: ''
  };

  constructor(private userService: UserService, private router: Router) {}

  handleSubmit() {
    this.userService.addNewUser(this.newUser).subscribe({
      next: (user) => {
        alert('User added successfully');
        this.router.navigate(['/products_parent']);
      },
      error: () => {
        alert('Failed to add user');
      }
    });
  }
}
