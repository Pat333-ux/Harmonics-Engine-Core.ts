export class HarmonicsEngine {
  constructor() {
    this.generators = [];
  }

  addGenerator(fn) {
    this.generators.push(fn);
  }

  synthesize(input) {
    let output = input;
    for (const g of this.generators) {
      output = g(output);
    }
    return output;
  }
}
