import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  mostrarLista: boolean = true;

  cambiarALista(): void {
    this.mostrarLista = true;
  }
  cambiarAFormulario(): void {
    this.mostrarLista = false;
  }
}