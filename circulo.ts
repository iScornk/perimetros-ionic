import { Figura } from './figura';

export class Circulo extends Figura {
  constructor(public radio: number) {
    super('Círculo');
  }

  override perimetro(): number {
    return 2 * Math.PI * this.radio;
  }
}
