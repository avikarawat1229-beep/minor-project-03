import { getWeatherCity } from "./api.js";
import { renderError, renderWeather } from "./domRenderer.js";

const cityInput = document.getElementById("city-input");
const container = document.getElementById("weather-result");

let abortController = null;
let debounceTimer;

const handleWeatherSearch =  async () => {
  const city = cityInput.value.trim();
  if(!city) {
    renderError("Please Enter a City Name First!");
    return;
  }

  if(abortController) {
    abortController.abort();
  }

  abortController = new AbortController();
  const { signal } = abortController;

  try {
    container.innerHTML = `<p class="loading">Fetching data...</p>`;
    const data = await getWeatherCity(city,signal);
    renderWeather(data);
  } catch(err) {
    if(err.name === "AbortError") {
      return;
    }
    if(err.status === 404) {
      renderError(`City "${city}" not found.Please check the spelling!`);
    } else if(err.status === 401) {
      renderError("Invalid API key. Please check your config file.");
    } else {
      renderError(`Error Code: ${err.status || "Unknown"}`)
    }
  }
};


cityInput.addEventListener("input", () => {
  clearTimeout(debounceTimer);

  debounceTimer = setTimeout(() => {
    handleWeatherSearch();
  },1000);
});

cityInput.addEventListener("keypress", (e)=> {
  if(e.key == "Enter") {
    clearTimeout(debounceTimer);
    handleWeatherSearch();
  }
})