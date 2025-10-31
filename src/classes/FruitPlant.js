import Plant from "./Plant";

export default class FruitPlant extends Plant {
  constructor(name, fruitName) {
    super(name);
    this.fruitName = fruitName;
    this.fruits = 0;
  }

  water() {
    super.water();
    if (this.waterLevel % 3 === 0) {
      this.fruits += 1; // ทุกๆ 3 ครั้งจะได้ผลไม้ 1 ผล
    }
  }

  harvest() {
    const harvested = this.fruits;
    this.fruits = 0;
    return `เก็บ ${harvested} ${this.fruitName}(s) 🍊 แล้ว!`;
  }

  getStatus() {
    const base = super.getStatus();
    return `${base} | มีผลไม้ ${this.fruits} ลูก`;
  }
}
