import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from "axios";
import Weatherform from "./components/Weatherform";
import WeatherDisplay from "./components/WeatherDisplay";
import MapDisplay from "./components/MapDisplay";


function App() {
  const [weather, setWeather] = useState(null);
  const [coords, setCoords] = useState(null);
  const [loading, setLoading] = useState(false);
    
  const handleSearch = async (lat, lng) => {
    setLoading(true);
    setWeather(null);
    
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
    } finally {
      setLoading(false);
    }

  };
 
  return (
    <>
      <h1>Weather App with Google Maps</h1>

      <WeatherForm onSearch={handleSearch} coords={coords} />

      <button onClick={() => {
        if (navigator.geolocation){
          navigator.geolocation.getCurrentPosition(
            (position) => {
              const lat = position.coords.latitude;
              const lng = position.coords.longitude;
              handleSearch(lat, lng);
            },
            (error) => {
              console.error("Error getting location:", error);
              alert("Unable to get location. Please try again.");
            }
          );
        } else {
          alert("Geolocation is not supported by this browser.");
        }
      }}> 
        Get weather for My Location 
        </button>
      {loading? (
        <p>Loading weather data...</p>
      ): (
        weather && <WeatherDisplay weatherData={weather} />
      )}
       {<MapDisplay coords={coords || {lat: 39.8283, lng: -98.5795}} onMapClick={handleSearch} />}
        
    </>
  );
}

export default App
