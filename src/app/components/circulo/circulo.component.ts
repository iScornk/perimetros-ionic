import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { Circulo } from '../../models/circulo';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, NgIf],
})
export class CirculoComponent {
  radio: number | null = null;
  resultado: number | null = null;

  calcular(): void {
    if (this.radio === null || this.radio <= 0) {
      this.resultado = null;
      return;
    }

    const c = new Circulo(this.radio);
    this.resultado = c.perimetro();
  }
}
