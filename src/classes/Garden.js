export default class Garden {
  constructor() {
    this.plants = [];
  }

  addPlant(plant) {
    this.plants.push(plant);
  }

  getAllPlants() {
    return this.plants;
  }
}
