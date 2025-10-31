import Fertilizer from "./Fertilizer";

export default class WaterFertilizer extends Fertilizer {
  constructor() {
    super("ปุ๋ยน้ำ 💧");
  }

  apply(plant) {
    plant.waterLevel += 2; // เพิ่มน้ำพิเศษ
    return `${this.name} ช่วยให้ ${plant.name} ชุ่มน้ำมากขึ้น!`;
  }
}
