import { WEATHER_API_KEY, WEATHER_BASE_URL } from "./config.js";

export const apiRequest = async (request, signal) => {
    const response = await fetch(request, { signal });

     if(!response.ok) {
      const error = new Error(`HTTP_ERROR_${response.status}`);
      error.status = response.status;
      throw error;
    }
    return await response.json();
}

export const getWeatherCity = async (city,signal) => {
    const url = `${WEATHER_BASE_URL}?q=${city}&appid=${WEATHER_API_KEY}&units=metric`;
    return await apiRequest(url,signal);
}
