import { Component } from '@angular/core';

@Component({
  selector: 'app-distancia',
  standalone: false,
  templateUrl: './distancia.html',
})
export class Distancia {
  x1: string = '';
  y1: string = '';
  x2: string = '';
  y2: string = '';
  resultado: number = 0;

  calcularDistancia(): void {
    const numX1 = parseFloat(this.x1);
    const numY1 = parseFloat(this.y1);
    const numX2 = parseFloat(this.x2);
    const numY2 = parseFloat(this.y2);

    const restaX = numX2 - numX1;
    const restaY = numY2 - numY1;

    const cuadradoX = restaX * restaX;
    const cuadradoY = restaY * restaY;

    this.resultado = Math.sqrt(cuadradoX + cuadradoY);
  }

  calcular(): void {
    this.calcularDistancia();
  }
}
