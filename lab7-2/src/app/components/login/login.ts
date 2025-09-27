// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-login',
//   imports: [],
//   templateUrl: './login.html',
//   styleUrl: './login.css'
// })
// export class Login {

// }

// import { UserService } from 'src/app/Services/user-service';
// import { UserAuth } from 'src/app/Services/user-auth';
// import { Iuser } from 'src/app/Models/iuser';

import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../../service/user-service';
import { UserAuth } from '../../service/user-auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginData = {
    email: '',
    password: '',
  };

  loginError = '';

  constructor(
    private router: Router,
    private userService: UserService,
    private userAuth: UserAuth
  ) {}

  handleLogin() {
    this.userService
      .getUserByEmailAndPassword(this.loginData.email, this.loginData.password)
      .subscribe({
        next: (res) => {
          if (res.length > 0) {
            this.userAuth.login(this.loginData.email, this.loginData.password);
            this.router.navigate(['/home']);
          } else {
            this.loginError = 'Invalid email or password';
          }
        },
      });
  }
}
