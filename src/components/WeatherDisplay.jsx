import React from "react";

const WeatherDisplay = ({weatherData}) => {
    if (!weatherData) return null;

    const summary = weatherData.properties.periods[0];

    return (
        <div className="weather-container">
            <h2>Weather Forecast</h2>
            <p>Condition: {summary.shortForecast}</p>
            <p>Temperature: {summary.temperature} °{summary.temperatureUnit}</p>
            <p>Wind: {summary.windSpeed} {summary.windDirection}</p>
        </div>
    );
};  

export default WeatherDisplay;