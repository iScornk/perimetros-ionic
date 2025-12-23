import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { TrianguloEscaleno } from '../../models/triangulo';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, NgIf],
})
export class TrianguloComponent {
  ladoA: number | null = null;
  ladoB: number | null = null;
  ladoC: number | null = null;

  resultado: number | null = null;
  error: string | null = null;

  calcular(): void {
    this.error = null;
    this.resultado = null;

    if (
      this.ladoA === null || this.ladoB === null || this.ladoC === null ||
      this.ladoA <= 0 || this.ladoB <= 0 || this.ladoC <= 0
    ) {
      this.error = 'Ingrese los 3 lados con valores mayores a 0.';
      return;
    }

    // Validación básica de triángulo (desigualdad triangular)
    if (
      this.ladoA + this.ladoB <= this.ladoC ||
      this.ladoA + this.ladoC <= this.ladoB ||
      this.ladoB + this.ladoC <= this.ladoA
    ) {
      this.error = 'Los lados no forman un triángulo válido (revise la desigualdad triangular).';
      return;
    }

    const t = new TrianguloEscaleno(this.ladoA, this.ladoB, this.ladoC);
    this.resultado = t.perimetro();
  }
}
