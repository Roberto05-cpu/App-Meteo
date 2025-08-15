import React, { useState } from "react";

import Base from "./Component/Base";
import Navbar from "./Component/Navbar";
import Forecast from "./Pages/Forecast";
import Home from "./Pages/Home";
import { Routes, Route } from "react-router-dom";
import { weatherCodes } from "./constantes";

function App() {
  const [currentWeather, setCurrentWeather] = useState({}); // pour la recherche
  const [localWeather, setLocalWeather] = useState({}); // pour la position
  const [forecasts, setForecasts] = useState([]);

  // Afficher la météo d'une ville par défaut dans la barre latérale au chargement
  React.useEffect(() => {
    if (!currentWeather.temperature) {
      const API_KEY = "129e4ec8e47a45d9a0d15914250908";
      const API_URL = `http://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=Douala&days=7`;
      getWeatherDetails(API_URL);
    }
    // eslint-disable-next-line
  }, []);
  //const [error, setError] = useState("false")

  // Pour la recherche
  const getWeatherDetails = async (API_URL) => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      const temperature = data.current.temp_c;
      const description = data.current.condition.text;
      const weatherIcon = Object.keys(weatherCodes).find((icon) =>
        weatherCodes[icon].includes(data.current.condition.code)
      );
      const date = data.location.localtime;
      const pays = data.location.country;
      const name = data.location.name;
      setCurrentWeather({
        temperature,
        description,
        weatherIcon,
        date,
        pays,
        name,
      });
    } catch (error) {
      console.log(error);
      //setError("true")
    }
  };

  // Pour la position actuelle
  const getLocalWeather = async (lat, lon) => {
    try {
      const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
      const API_URL = `http://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${lat},${lon}&days=7`;
      const response = await fetch(API_URL);
      const data = await response.json();
      console.log(data);
      const temperature = data.current.temp_c;
      const description = data.current.condition.text;
      const weatherIcon = Object.keys(weatherCodes).find((icon) =>
        weatherCodes[icon].includes(data.current.condition.code)
      );
      const date = data.location.localtime;
      const pays = data.location.country;
      const name = data.location.name;
      setLocalWeather({
        temperature,
        description,
        weatherIcon,
        date,
        pays,
        name,
      });

      const futurDays = data.forecast.forecastday.slice(1);
      const nextDaysForecast = futurDays.map((day) => {
        const midnightForecast = day.hour.find((h) => h.time.includes("00:00"));
        return {
          date: day.date,
          temperature: midnightForecast.temp_c,
          icon: Object.keys(weatherCodes).find((icon) =>
            weatherCodes[icon].includes(data.current.condition.code)
          ),
        };
      });
      setForecasts(nextDaysForecast);
    } catch (error) {
      console.log(error);
    }
  };

  /*if (error) {
    return <div>Une erreur est survenue</div>
  } */

  return (
    <div className="w-full h-[100vh] flex">
      <div className="w-4/12 bg-blue-700 h-full">
        <Navbar />
        <Base
          getWeatherDetails={getWeatherDetails}
          currentWeather={currentWeather}
        />
      </div>
      <div className="flex-1 bg-blue-400">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                getLocalWeather={getLocalWeather}
                localWeather={localWeather}
              />
            }
          />
          <Route
            path="/forecast"
            element={
              <Forecast
                getLocalWeather={getLocalWeather}
                forecasts={forecasts}
              />
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
