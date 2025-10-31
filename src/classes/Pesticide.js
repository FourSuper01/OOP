import Fertilizer from "./Fertilizer";

export default class Pesticide extends Fertilizer {
  constructor() {
    super("ยาแมลง 🧴");
  }

  apply(plant) {
    if (plant.waterLevel < 1) {
      return `${plant.name} เหี่ยวเกินไปรักษาไม่ทัน 🥀`;
    }
    plant.waterLevel += 1;
    return `${this.name} ช่วยให้ ${plant.name} ฟื้นตัวจากแมลงกัด 💪`;
  }
}
