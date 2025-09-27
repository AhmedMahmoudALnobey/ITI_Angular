import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./Componets/navbar/navbar";
// import { Home } from "./Componets/home/home";
import { Footer } from "./Componets/footer/footer";
import { Products } from "./Componets/products/products";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, Products],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'E-Commence';
}
