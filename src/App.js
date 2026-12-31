import "./App.css";
import Weather from "./Weather";

function App() {
  return (
    <div className="WeatherApp">
      <div className="container">
        <div className="weather-container">
          {/* Weather Component */}
          <Weather />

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
