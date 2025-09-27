import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserAuth {
  propSub: BehaviorSubject<boolean>;
  constructor() {
    this.propSub = new BehaviorSubject<boolean>(false);
  }

  login(username: string, password: string) {
    let token = '123345655555555';
    localStorage.setItem('userToken', token);
    this.propSub.next(true);
  }
  logout() {
    localStorage.removeItem('userToken');
    this.propSub.next(false);
  }
  get isUserLogged(): boolean {
    return localStorage.getItem('userToken') ? true : false;
  }

  userLoggedMethod() {
    return this.propSub;
  }
}
