import { Figura } from './figura';

export class TrianguloEscaleno extends Figura {
  constructor(public ladoA: number, public ladoB: number, public ladoC: number) {
    super('Triángulo escaleno');
  }

  override perimetro(): number {
    return this.ladoA + this.ladoB + this.ladoC;
  }
}
