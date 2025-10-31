export default class Pest {
  constructor(name) {
    this.name = name;
  }

  attack(plant) {
    plant.waterLevel -= 1;
    return `${this.name} กัด ${plant.name}! 😈`;
  }
}
