import { useState } from "react";

const Weather = () => {
  let [county, setCountry] = useState("");
  let [city, setCity] = useState("");
  let [temperature, setTemperature] = useState("");
  let [cities, setCities] = useState([]);

  const addCity = () => {
    if (county === "" || city === "" || temperature === "") {
      return;
    }
    console.log("RADI");

    const newCity = [
      {
        name: city,
        county: county,
        temperature: temperature,
      },
    ];

    setCities((currentCities) => [...currentCities, ...newCity]);
  };

  return (
    <div>
      <input
        type="text"
        onInput={(e) => {
          setCountry(e.target.value);
        }}
      />
      <input
        type="text"
        onInput={(e) => {
          setCity(e.target.value);
        }}
      />
      <input
        type="number"
        onInput={(e) => {
          setTemperature(e.target.value);
        }}
      />

      <button onClick={addCity}>Add city</button>

      {cities.map((city, index) => {
        return <p key={index}>{city.name}</p>;
      })}
    </div>
  );
};

export default Weather;
