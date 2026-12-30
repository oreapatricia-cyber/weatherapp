import "./App.css";

function App() {
  return (
    <div className="WeatherApp">
      <div className="container">
        <div className="weather-container">
          {/* Search Form */}
          <form className="search-form">
            <div className="row">
              <div className="col-9">
                <input
                  type="search"
                  placeholder="Enter a city..."
                  className="form-control search-input"
                />
              </div>

              <div className="col-3">
                <button type="button" className="btn search-button">
                  Search
                </button>
              </div>
            </div>
          </form>

          {/* Current Weather */}
          <div className="weather-info">
            <div className="row align-items-center">
              <div className="col-md-7">
                <h1>San Francisco</h1>

                <p>
                  Tuesday 19:36, moderate rain
                  <br />
                  Humidity: <strong>88%</strong>, Wind:{" "}
                  <strong>12.86 km/h</strong>
                </p>
              </div>

              <div className="col-md-5">
                <div className="temperature">
                  <span className="weather-icon">☁️</span>
                  <span className="temperature-value">12</span>
                  <span className="temperature-unit">°C</span>
                </div>
              </div>
            </div>
          </div>

          {/* Weather Forecast */}
          <div className="weather-forecast">
            <div className="row text-center">
              {[
                { day: "Tue", high: 15, low: 9 },
                { day: "Wed", high: 15, low: 10 },
                { day: "Thu", high: 14, low: 11 },
                { day: "Fri", high: 12, low: 9 },
                { day: "Sat", high: 13, low: 11 },
              ].map((forecast) => (
                <div className="col" key={forecast.day}>
                  <div className="forecast-day">{forecast.day}</div>

                  <div className="forecast-icon">☁️</div>

                  <div className="forecast-temperatures">
                    <span>{forecast.high}°</span>
                    <span>{forecast.low}°</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <footer>
            This project was coded by Patricia Orea and is open-sourced on
            GitHub.
          </footer>
        </div>
      </div>
    </div>
  );
}

export default App;
