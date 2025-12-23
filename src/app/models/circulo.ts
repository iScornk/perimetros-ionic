import { Figura } from 'src/app/models/figura';



export class Circulo extends Figura {
  constructor(public radio: number) {
    super('Círculo');
  }

  perimetro(): number {
    return 2 * Math.PI * this.radio;
  }
}
