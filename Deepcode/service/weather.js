import axios from "axios";
import { fileURLToPath } from "url";

async function getWeatherByCity(cityName) {
  const apiKey = "84f0c05e16abc57b03ca8fa00b59f78e";
  const encodedCityName = encodeURIComponent(cityName);
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodedCityName}&appid=${apiKey}&units=metric`;

  try {
    const response = await axios.get(url);
    return response.status === 200 ? response.data : null;
  } catch (error) {
    console.error("Error fetching weather data:", error.message);
    throw error;
  }
}

export const weatherService = {
  getWeatherByCity,
};
