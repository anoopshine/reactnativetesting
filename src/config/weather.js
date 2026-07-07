// TODO: replace with your own OpenWeatherMap API key (https://openweathermap.org/api)
export const WEATHER_API_KEY = 'd8e2a98c407c07f3ef6302fd6c2cfab0';

export const DEFAULT_CITY = 'London';

const WEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';
const ICON_BASE_URL = 'https://openweathermap.org/img/wn';

export const getWeatherIconUrl = (icon) => `${ICON_BASE_URL}/${icon}@2x.png`;

export const fetchWeather = async (city) => {
  const url = `${WEATHER_BASE_URL}?q=${encodeURIComponent(city)}&units=metric&appid=${WEATHER_API_KEY}`;
  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.message || 'Failed to fetch weather');
  }

  return data;
};
