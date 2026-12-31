import { useState } from "react";
import axios from "axios";

function Weather() {
  const [city, setCity] = useState("San Francisco");
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Add your SheCodes API key locally
  const apiKey = "94bo483a37241b0t66efb57f3864046e";

  // Format timestamp in the searched city's time zone
  function formatDate(timestamp, cityName) {
    if (!timestamp) {
      return "Time unavailable";
    }

    const timeZones = {
      "san francisco": "America/Los_Angeles",
      miami: "America/New_York",
      rome: "Europe/Rome",
      london: "Europe/London",
      paris: "Europe/Paris",
      milan: "Europe/Rome",
      florence: "Europe/Rome",
      "new york": "America/New_York",
    };

    const selectedCity = cityName?.trim().toLowerCase();
    const timeZone = timeZones[selectedCity];

    if (!timeZone) {
      return "City local time unavailable";
    }

    const date = new Date(timestamp * 1000);

    return new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: timeZone,
    }).format(date);
  }

  // Format forecast day
  function formatDay(timestamp) {
    const date = new Date(timestamp * 1000);

    return date.toLocaleDateString("en-US", {
      weekday: "short",
      timeZone: "UTC",
    });
  }

  // Format weather icon URL
  function getIconUrl(iconUrl) {
    if (!iconUrl) {
      return "";
    }

    return iconUrl.replace("http://", "https://");
  }

  // Search for weather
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

    const forecastUrl = "https://api.shecodes.io/weather/v1/forecast";

    const params = {
      query: searchedCity,
      key: apiKey,
      units: "metric",
    };

    try {
      const currentResponse = await axios.get(currentUrl, {
        params,
      });

      const forecastResponse = await axios.get(forecastUrl, {
        params,
      });

      setWeatherData(currentResponse.data);

      setForecastData(forecastResponse.data.daily || []);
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
                ? formatDate(weatherData.time, weatherData.city)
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

      {/* Five-Day Forecast */}
      <div className="weather-forecast">
        <div className="row text-center">
          {forecastData.length > 0 ? (
            forecastData.slice(0, 5).map((forecast) => (
              <div className="col" key={forecast.time}>
                <div className="forecast-day">{formatDay(forecast.time)}</div>

                <div className="forecast-icon">
                  {forecast.condition?.icon_url ? (
                    <img
                      src={getIconUrl(forecast.condition.icon_url)}
                      alt={forecast.condition.description || "Forecast weather"}
                      width="45"
                      height="45"
                    />
                  ) : (
                    "☁️"
                  )}
                </div>

                <div className="forecast-temperatures">
                  <span>{Math.round(forecast.temperature.maximum)}°</span>

                  <span>{Math.round(forecast.temperature.minimum)}°</span>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center">
              Search for a city to see the forecast.
            </p>
          )}
        </div>
      </div>
    </>
  );
}

export default Weather;
