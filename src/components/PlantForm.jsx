import { useState } from "react";
import Plant from "../classes/Plant";
import FruitPlant from "../classes/FruitPlant";

export default function PlantForm({ garden, setPlants }) {
  const [name, setName] = useState("");
  const [fruitName, setFruitName] = useState("");

  const handleAddPlant = () => {
    if (!name) return alert("กรุณากรอกชื่อต้นไม้");

    let newPlant;
    if (fruitName) {
      newPlant = new FruitPlant(name, fruitName);
    } else {
      newPlant = new Plant(name);
    }

    garden.addPlant(newPlant);
    setPlants([...garden.getAllPlants()]);
    setName("");
    setFruitName("");
  };

  return (
    <div>
      <h2>เพิ่มต้นไม้ใหม่ 🌿</h2>
      <input
        type="text"
        placeholder="ชื่อต้นไม้ เช่น ต้นมะม่วง"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="ชื่อผลไม้ (ถ้ามี)"
        value={fruitName}
        onChange={(e) => setFruitName(e.target.value)}
      />
      <button onClick={handleAddPlant}>เพิ่ม</button>
    </div>
  );
}
