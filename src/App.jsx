import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from "axios";
import WeatherForm from "./components/WeatherForm";
import WeatherDisplay from "./components/WeatherDisplay";
import MapDisplay from "./components/MapDisplay";


function App() {
  const [weather, setWeather] = useState(null);
  const [coords, setCoords] = useState(null);
  
  const handleSearch = async (lat, lng) => {
    try {
      const pointResponse = await axios.get(`https://api.weather.gov/points/${lat},${lng}`);
      const {cwa: office, gridX, gridY} = pointResponse.data.properties;
      
      const forecastResponse = await axios.get(
       `https://api.weather.gov/gridpoints/${office}/${gridX},${gridY}/forecast`
      );
      
      setWeather(forecastResponse.data);
      setCoords({ lat: Number(lat), lng: Number(lng) });
    } catch (error) {
      console.error("Error fetching weather:", error);
    }

  };
 
  return (
    <>
      <h1>Weather App with Google Maps</h1>

      <WeatherForm onSearch={handleSearch} />
      <WeatherDisplay weatherData={weather} />
      <MapDisplay coords={coords} />
    </>
  );
}

export default App
