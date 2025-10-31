export default class Fertilizer {
  constructor(name) {
    this.name = name;
  }

  apply(plant) {
    return `${this.name} ไม่มีผลอะไรกับ ${plant.name}`;
  }
}
