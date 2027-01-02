import { useState } from "react";
import axios from "axios";
import tzlookup from "tz-lookup";

function Weather() {
  const [city, setCity] = useState("San Francisco");
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Use your SheCodes API key for local testing
  const apiKey = "94bo483a37241b0t66efb57f3864046e";

  // Find the city's time zone using its coordinates
  function formatDate(timestamp, coordinates) {
    if (!timestamp) {
      return "Time unavailable";
    }

    const latitude = Number(coordinates?.latitude);
    const longitude = Number(coordinates?.longitude);

    if (
      !coordinates ||
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude)
    ) {
      return "City local time unavailable";
    }

    try {
      const timeZone = tzlookup(latitude, longitude);
      const date = new Date(timestamp * 1000);

      return new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: timeZone,
      }).format(date);
    } catch (error) {
      console.error("Time zone error:", error);
      return "City local time unavailable";
    }
  }

  // Format weather icon URL
  function getIconUrl(iconUrl) {
    if (!iconUrl) {
      return "";
    }

    return iconUrl.replace("http://", "https://");
  }

  // Search for live weather
  async function searchWeather(event) {
    event.preventDefault();

    const searchedCity = city.trim();

    if (!searchedCity) {
      setError("Please enter a city.");
      return;
    }

    setLoading(true);
    setError("");

    const currentUrl = "https://api.shecodes.io/weather/v1/current";

    const params = {
      query: searchedCity,
      key: apiKey,
      units: "metric",
    };

    try {
      const response = await axios.get(currentUrl, {
        params,
      });

      setWeatherData(response.data);
    } catch (error) {
      console.error("Weather API error:", error);
      setError("Unable to retrieve weather information. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Search Form */}
      <form className="search-form" onSubmit={searchWeather}>
        <div className="row">
          <div className="col-9">
            <input
              type="search"
              placeholder="Enter a city..."
              className="form-control search-input"
              value={city}
              onChange={(event) => setCity(event.target.value)}
            />
          </div>

          <div className="col-3">
            <button
              type="submit"
              className="btn search-button"
              disabled={loading}
            >
              {loading ? "Loading..." : "Search"}
            </button>
          </div>
        </div>
      </form>

      {/* Error Message */}
      {error && (
        <p role="alert" className="mt-3">
          {error}
        </p>
      )}

      {/* Current Weather */}
      <div className="weather-info">
        <div className="row align-items-center">
          {/* City and Weather Details */}
          <div className="col-md-7">
            <h1>{weatherData ? weatherData.city : "San Francisco"}</h1>

            <p>
              {weatherData
                ? formatDate(weatherData.time, weatherData.coordinates)
                : "Search to see current weather"}
              <br />
              {weatherData
                ? weatherData.condition.description
                : "Weather information"}
              <br />
              Humidity:{" "}
              <strong>
                {weatherData ? `${weatherData.temperature.humidity}%` : "--"}
              </strong>
              , Wind:{" "}
              <strong>
                {weatherData ? `${weatherData.wind.speed} km/h` : "--"}
              </strong>
            </p>
          </div>

          {/* Temperature and Weather Icon */}
          <div className="col-md-5">
            <div className="temperature">
              {weatherData?.condition?.icon_url ? (
                <img
                  src={getIconUrl(weatherData.condition.icon_url)}
                  alt={weatherData.condition.description || "Current weather"}
                  className="weather-icon"
                  width="70"
                  height="70"
                />
              ) : (
                <span className="weather-icon">☁️</span>
              )}

              <span className="temperature-value">
                {weatherData
                  ? Math.round(weatherData.temperature.current)
                  : "--"}
              </span>

              <span className="temperature-unit">°C</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Weather;
