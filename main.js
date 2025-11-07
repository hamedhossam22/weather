// --- المتغيرات الأساسية ---
const apiKey = "184cf21594ea4722a6f142536251609"; 
const searchInput = document.getElementById("searchInput");
const weatherResult = document.getElementById("weatherResult");

searchInput.addEventListener("input", () => {
  const city = searchInput.value.trim();
  if (city.length > 2) { 
    getWeather(city);
  } else {
    weatherResult.innerHTML = "";
  }
});


async function getWeather(city) {
  try {
    const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3&aqi=no&alerts=no`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error('City not found');
    }
    const data = await response.json();

    // عرض البيانات باستخدام الدالة الجديدة
    displayWeather(data);

  } catch (error) {
    console.error(error);
    weatherResult.innerHTML = `<p class="error-msg">❌ No results found. Please check the city name.</p>`;
  }
}

// --- دالة عرض التصميم الجديد ---
function displayWeather(data) {
  // 1. استخراج البيانات المطلوبة
  const location = data.location;
  const current = data.current;
  const forecast = data.forecast.forecastday;

  // 2. تنسيق التواريخ
  const todayDate = new Date(forecast[0].date);
  const tomorrowDate = new Date(forecast[1].date);
  const afterTomorrowDate = new Date(forecast[2].date);
  
  const options = { weekday: 'long' };
  const dateOptions = { day: 'numeric', month: 'long' };

  // 3. بناء الـ HTML
  const todayCard = `
    <div class="weather-card today-card">
      <div class="card-header">
        <span class="day-name">${todayDate.toLocaleDateString("en-US", options)}</span>
        <span class="date">${todayDate.toLocaleDateString("en-US", dateOptions)}</span>
      </div>
      <div class="card-body">
        <p class="city-name">${location.name}</p>
        <p class="temp-large">${Math.round(current.temp_c)}°C</p>
        <img src="https:${current.condition.icon}" alt="${current.condition.text}" class="condition-icon">
        <p class="condition-text">${current.condition.text}</p>
      </div>
      <div class="card-footer">
        <div class="detail-item">
          <i class="fa-solid fa-umbrella"></i>
          <span>${forecast[0].day.daily_chance_of_rain}%</span>
        </div>
        <div class="detail-item">
          <i class="fa-solid fa-wind"></i>
          <span>${current.wind_kph}km/h</span>
        </div>
        <div class="detail-item">
          <i class="fa-regular fa-compass"></i>
          <span>${current.wind_dir}</span>
        </div>
      </div>
    </div>
  `;

  const tomorrowCard = `
    <div class="weather-card forecast-card">
      <div class="card-header">
        <span class="day-name">${tomorrowDate.toLocaleDateString("en-US", options)}</span>
      </div>
      <div class="card-body">
        <img src="https:${forecast[1].day.condition.icon}" alt="${forecast[1].day.condition.text}" class="condition-icon-small">
        <p class="temp-forecast-max">${Math.round(forecast[1].day.maxtemp_c)}°C</p>
        <p class="temp-forecast-min">${Math.round(forecast[1].day.mintemp_c)}°</p>
        <p class="condition-text-small">${forecast[1].day.condition.text}</p>
      </div>
    </div>
  `;

  const afterTomorrowCard = `
    <div class="weather-card forecast-card">
      <div class="card-header">
        <span class="day-name">${afterTomorrowDate.toLocaleDateString("en-US", options)}</span>
      </div>
      <div class="card-body">
        <img src="https:${forecast[2].day.condition.icon}" alt="${forecast[2].day.condition.text}" class="condition-icon-small">
        <p class="temp-forecast-max">${Math.round(forecast[2].day.maxtemp_c)}°C</p>
        <p class="temp-forecast-min">${Math.round(forecast[2].day.mintemp_c)}°</p>
        <p class="condition-text-small">${forecast[2].day.condition.text}</p>
      </div>
    </div>
  `;

  // 4. وضع الكروت في الصفحة
  weatherResult.innerHTML = `
    <div class="weather-card-group">
      ${todayCard}
      ${tomorrowCard}
      ${afterTomorrowCard}
    </div>
  `;
}