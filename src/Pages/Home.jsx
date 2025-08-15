import React, { useEffect } from "react";

const Home = ({ getLocalWeather, localWeather }) => {
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        getLocalWeather(lat, lon);
      });
    }
  }, [getLocalWeather]);

  return (
    <div className=" h-full">
      <h1 className="mb-8 text-4xl font-bold text-white text-center pt-9">
        SOYEZ TOUJOURS A L'AFFUT DE LA METEO
      </h1>
      <div className=" bg-opacity-20 rounded-lg p-8 flex flex-col items-center">
        <p className="text-white text-2xl">
          Vous etes actuellement au{" "}
          <span className="font-bold">{localWeather.pays}({localWeather.name})</span>, meteo actuelle:
        </p>
        <img
          src={`src/icons/${localWeather.weatherIcon}.svg`}
          className="h-[420px] w-[420px] mb-4"
          alt="weather icon"
        />
        <div className="text-5xl font-bold text-black mb-2">
          {localWeather.temperature}°C
        </div>
        <div className="text-lg text-black mb-2">
          {localWeather.description}
        </div>
        {typeof localWeather.date === "string" && (
          <div className="text-md text-gray-700 mt-2">
            {localWeather.date.split(" ")[0]}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
