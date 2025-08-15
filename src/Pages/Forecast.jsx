import React, { useEffect } from "react";
import WbCloudyIcon from "@mui/icons-material/WbCloudy";

const Forecast = ({ getLocalWeather, forecasts }) => {
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        getLocalWeather(lat, lon);
      });
    }
  }, []);

  return (
    <div>
      <h1 className="flex flex-col-reverse text-center text-white items-center gap-0.5 text-2xl font-bold">
        Forecast
        <WbCloudyIcon fontSize="large" style={{ fontSize: 60 }} />
      </h1>
      <p className="text-center text-2xl text-white">
        Les previsions pour les jours a venir (00:00)
      </p>
      <div className="grid grid-cols-3 ml-30 gap-16 mt-5">
        {forecasts.map((forecast, index) => (
          <div key={index} className="flex flex-col items-center">
            <img
              src={`src/icons/${forecast.icon}.svg`}
              className="h-[200px] w-[200px] mb-4"
              alt="weather icon"
            />
            <h1 className="text-white font-bold text-4xl">
              {forecast.temperature}°C
            </h1>
            <p className="text-white">{forecast.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forecast;
