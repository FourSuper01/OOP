export default class Plant {
  constructor(name) {
    this.name = name;
    this.waterLevel = 0; // ระดับน้ำเริ่มต้น
  }

  water() {
    this.waterLevel += 1;
  }

  getStatus() {
    if (this.waterLevel < 2) return `${this.name} กำลังเหี่ยว 🥀`;
    if (this.waterLevel < 4) return `${this.name} สดชื่นขึ้น 😊`;
    return `${this.name} แข็งแรงมาก! 🌿`;
  }
}
