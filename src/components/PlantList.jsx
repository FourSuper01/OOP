import WaterFertilizer from "../classes/WaterFertilizer";
import FruitFertilizer from "../classes/FruitFertilizer";
import Pest from "../classes/Pest";
import Pesticide from "../classes/Pesticide";


export default function PlantList({ plants, setPlants }) {
  const handleWater = (index) => {
    plants[index].water();
    setPlants([...plants]);
  };

  const handleHarvest = (index) => {
    if (plants[index].harvest) {
      alert(plants[index].harvest());
      setPlants([...plants]);
    } else {
      alert("ต้นนี้ไม่มีผลไม้ให้เก็บครับ 🌱");
    }
  };

  const handleFertilize = (index) => {
  const plant = plants[index];
  let fertilizer;

  // ถ้าเป็น FruitPlant ให้ใช้ปุ๋ยผลไม้, ถ้าไม่ใช่ใช้ปุ๋ยน้ำ
  if (plant.fruits !== undefined) {
    fertilizer = new FruitFertilizer();
  } else {
    fertilizer = new WaterFertilizer();
  }

  const message = fertilizer.apply(plant);
  alert(message);
  setPlants([...plants]);
};
  const handlePestAttack = (index) => {
  const pest = new Pest("หนอนผีเสื้อ 🐛");
  const message = pest.attack(plants[index]);
  alert(message);
  setPlants([...plants]);
};

const handlePesticide = (index) => {
  const pesticide = new Pesticide();
  const message = pesticide.apply(plants[index]);
  alert(message);
  setPlants([...plants]);
};

  return (
    <div>
      <h2>🌼 รายการต้นไม้ในสวน</h2>
      {plants.length === 0 ? (
        <p>ยังไม่มีต้นไม้ในสวน</p>
      ) : (
        plants.map((p, i) => (
          <div key={i} style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
            <h3>{p.name}</h3>
            <p>{p.getStatus()}</p>
            <button onClick={() => handleWater(i)}>💧 รดน้ำ</button>
            <button onClick={() => handleHarvest(i)}>🍊 เก็บผล</button>
            <button onClick={() => handleFertilize(i)}>🌿 ใส่ปุ๋ย</button>
            <button onClick={() => handlePestAttack(i)}>🐛 โจมตีโดยแมลง</button>
            <button onClick={() => handlePesticide(i)}>🧴 ฉีดยาแมลง</button>
          </div>
        ))
      )}
    </div>
  );
}
