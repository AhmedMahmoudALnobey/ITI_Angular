import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ViewProfileComponent } from './view-profile.component';
import { EditProfileComponent } from './edit-profile.component';
import { LoginComponent } from './login.component';

const routes: Routes = [
  { path: 'view-profile', component: ViewProfileComponent },
  { path: 'edit-profile', component: EditProfileComponent },
  { path: 'login', component: LoginComponent }
];

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    ViewProfileComponent,
    EditProfileComponent,
    LoginComponent
  ]
})
export class UserModule {}
