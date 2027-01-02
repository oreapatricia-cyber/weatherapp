import "./App.css";
import Weather from "./Weather";

function App() {
  return (
    <div className="WeatherApp">
      <div className="container">
        <div className="weather-container">
          <Weather />
          This project was coded by Patricia Orea and is{" "}
          <a
            href="https://github.com/oreapatricia-cyber/weatherapp"
            target="_blank"
            rel="noopener noreferrer"
          >
            open-sourced on GitHub
          </a>
        </div>
      </div>
    </div>
  );
}

export default App;
