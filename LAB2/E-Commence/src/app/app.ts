import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./Componets/navbar/navbar";
// import { Home } from "./Componets/home/home";
import { Footer } from "./Componets/footer/footer";
import { Products } from "./Componets/products/products";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet, 
    Navbar, 
    Footer, 
    Products,
    FormsModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'E-Commence';
}
