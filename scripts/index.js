const API_KEY = '0fa08f3e4943cfc54634ebf780fbb679';

const searchForm = document.forms['search-form'];
const cityInput = document.getElementById('city-input');

const cityName = document.getElementById('city');
const countryName = document.getElementById('country');
const currentTime = document.getElementById('current_time');
const currentTemperature = document.getElementById('temperature');
const weatherText = document.getElementById('weather-text');
const feelsLike = document.getElementById('feels-like');
const uvIndex = document.getElementById('uv-index');
const windSpeed = document.getElementById('wind-speed');
const sunriseTime = document.getElementById('sunrise-time');
const sunsetTime = document.getElementById('sunset-time');
const currentHumidity = document.getElementById('humidity');
const currentVisibility = document.getElementById('visibility');
const airQuality = document.getElementById('air-quality');
const currentWindDirection = document.getElementById('direction');

const uvText = document.getElementById('uv-index-text');
const visibilityText = document.getElementById('visibility-text');
const airQualityText = document.getElementById('air-quality-text');

searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const searchACity = cityInput.value;

  getWeather(searchACity);
});

async function getWeather(CITY) {
  try {
    const response = await fetch(
      `http://api.weatherstack.com/current?access_key=${API_KEY}&query=${CITY}`,
    );

    if (!response.ok) {
      throw response;
    }

    console.log('response', response);

    const data = await response.json();
    console.log('data', data);
    renderWeather(data);
  } catch (err) {
    console.log(err);
  }
}

// getWeather('Rome');

getWeather('London');

function renderWeather(data) {
  cityName.textContent = data.location.name;
  countryName.textContent = data.location.country;
  currentTime.textContent = data.current.observation_time;
  currentTemperature.textContent = data.current.temperature;
  weatherText.textContent = data.current.weather_descriptions[0];
  feelsLike.textContent = data.current.feelslike;

  uvIndex.textContent = data.current.uv_index;
  windSpeed.textContent = data.current.wind_speed;
  currentWindDirection.textContent = data.current.wind_dir;
  // sunriseTime.textContent = data.current.astro.sunrise;
  // sunsetTime.textContent = data.current.astro.sunset;
  currentHumidity.textContent = data.current.humidity;
  currentVisibility.textContent = data.current.visibility;
  // airQuality.textContent = data.current.air_quality['gb-defra-index'];

  const uvValue = data.current.uv_index;
  updateUvText(uvValue);

  const visibilityValue = data.current.visibility;
  updateVisibilityText(visibilityValue);

  const airQualityValue = data.current.air_quality['gb-defra-index'];
  updateAirQualityText(airQualityValue);
}

function updateUvText(uvValue) {
  if (uvValue >= 11) {
    uvText.textContent = 'Extreme';
  } else if (uvValue >= 8) {
    uvText.textContent = 'Very High';
  } else if (uvValue >= 6) {
    uvText.textContent = 'High';
  } else if (uvValue >= 3) {
    uvText.textContent = 'Moderate';
  } else {
    uvText.textContent = 'Low';
  }
}

function updateVisibilityText(number) {
  if (number >= 10) {
    visibilityText.textContent = 'Clear view';
  } else if (number >= 5) {
    visibilityText.textContent = 'Moderate';
  } else {
    visibilityText.textContent = 'Poor Visibility';
  }
}

function updateAirQualityText(number) {
  if (number <= 3) {
    airQualityText.textContent = 'Good';
  } else if (number <= 6) {
    airQualityText.textContent = 'Moderate';
  } else if (number <= 9) {
    airQualityText.textContent = 'Poor';
  } else {
    airQualityText.textContent = 'Very Poor';
  }
}
