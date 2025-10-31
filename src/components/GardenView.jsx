import { useState } from "react";
import Garden from "../classes/Garden";
import PlantForm from "./PlantForm";
import PlantList from "./PlantList";
import Weather from "../classes/Weather";


export default function GardenView() {
  const [garden] = useState(new Garden());
  const [plants, setPlants] = useState([]);

  const handleWeather = () => {
    const weathers = ["rain", "sunny", "drought"];
    const randomWeather = weathers[Math.floor(Math.random() * weathers.length)];
    const weather = new Weather(randomWeather);

    const messages = plants.map((p) => weather.applyEffect(p));
    alert(`☁️ สภาพอากาศวันนี้: ${randomWeather}\n\n${messages.join("\n")}`);
    setPlants([...plants]);
  };

  return (
    <div>
      <button onClick={handleWeather}>🌦️ เปลี่ยนสภาพอากาศ</button>
      <PlantForm garden={garden} setPlants={setPlants} />
      <PlantList plants={plants} setPlants={setPlants} />
    </div>
  );
}
