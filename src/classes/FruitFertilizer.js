import Fertilizer from "./Fertilizer";

export default class FruitFertilizer extends Fertilizer {
  constructor() {
    super("ปุ๋ยผลไม้ 🍓");
  }

  apply(plant) {
    if (plant.fruits !== undefined) {
      plant.fruits += 2; // เพิ่มผลไม้ทันที
      return `${this.name} ทำให้ ${plant.name} มีผลไม้มากขึ้น!`;
    } else {
      return `${plant.name} ไม่ใช่ต้นไม้ผลไม้ 🌱`;
    }
  }
}
