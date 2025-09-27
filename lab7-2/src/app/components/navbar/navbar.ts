// import { Component } from '@angular/core';
// import { ImgStyle } from '../../directives/img-style';
// import { RouterLink, RouterModule } from '@angular/router';
// import { UserAuth } from '../../service/user-auth';

// @Component({
//   selector: 'app-navbar',
//   imports: [ImgStyle,RouterLink,RouterModule],
//   templateUrl: './navbar.html',
//   styleUrl: './navbar.css'
// })
// export class Navbar {

//   userLoggedInNav:boolean=false
//   constructor(private userAuth:UserAuth){
// this.userAuth.userLoggedMethod().subscribe((data)=>{
//   this.userLoggedInNav=data
// })
//   }
// }

import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserAuth } from '../../service/user-auth';
import { ImgStyle } from '../../directives/img-style';
import { RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [ImgStyle, RouterLink, RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  userLoggedInNav: boolean = false;

  constructor(private userAuth: UserAuth, private router: Router) {
    this.userLoggedInNav = this.userAuth.isUserLogged;

    this.userAuth.userLoggedMethod().subscribe((data) => {
      this.userLoggedInNav = data;
    });
  }

  logout() {
    this.userAuth.logout();
    this.router.navigate(['/login']);
  }
}
