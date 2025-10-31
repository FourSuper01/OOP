export default class Weather {
  constructor(type) {
    this.type = type;
  }

  applyEffect(plant) {
    switch (this.type) {
      case "rain":
        plant.waterLevel += 1;
        return `${plant.name} ได้รับน้ำจากฝน 🌧️`;
      case "sunny":
        plant.waterLevel -= 1;
        return `${plant.name} สูญเสียน้ำจากแดดแรง 🌞`;
      case "drought":
        plant.waterLevel -= 2;
        return `${plant.name} เหี่ยวเพราะอากาศแห้งแล้ง 🏜️`;
      default:
        return `${plant.name} ไม่มีการเปลี่ยนแปลงในวันนี้`;
    }
  }
}
