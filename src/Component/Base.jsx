import React from "react";
import SearchIcon from "@mui/icons-material/Search";

const Base = ({ getWeatherDetails, currentWeather }) => {
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  const handleCitySearch = (e) => {
    e.preventDefault();
    const searchInput = e.target.querySelector(".search-input");
    const API_URL = `http://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${searchInput.value}&days=7`;
    console.log(searchInput.value);
    getWeatherDetails(API_URL);
  };

  return (
    <div>
      <h1 className="text-white pt-9 text-center">
        Voulez vous connaitre la meteo d'une ville en particulier? recherchez
        ...
      </h1>
      <div className="mt-20 ml-34">
        <img
          src={`src/icons/${currentWeather.weatherIcon}.svg`}
          className="h-[150px] w-[150px] border-none"
        />
        <h1 className="mt-4 text-[17px] text-white ml-10">
          {currentWeather.description}
        </h1>
        <p className="text-6xl font-bold text-white mt-4 ml-5">
          {currentWeather.temperature}°C
        </p>
      </div>

      <div className="mt-10 ml-28">
        <form action="#" onSubmit={handleCitySearch}>
          <input
            type="text"
            style={{
              height: "27px",
              width: "170px",
              backgroundColor: "white",
              borderRadius: "15px",
              fontSize: "15px",
              padding: "5px",
              paddingLeft: "12%",
            }}
            className="search-input ml-5"
            required
          />
        </form>
        <SearchIcon
          style={{ position: "relative", top: "-25px", left: "30px" }}
        />
        <p className="mt-15 text-white font-bold ml-9">
          {currentWeather.date} <br />{" "}
          <span className="ml-9 font-extralight">{currentWeather.name}</span>
        </p>
      </div>
    </div>
  );
};

export default Base;
