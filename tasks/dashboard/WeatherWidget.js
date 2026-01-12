import UIComponent from "./UIComponent.js"

export default class WeatherWidget extends UIComponent {
  constructor() {
    super("Погода")
    this.currentCity = "Москва"
    this.currentLat = 55.7558
    this.currentLon = 37.6173
  }

  render() {
    super.render()

    const searchContainer = document.createElement("div")
    searchContainer.className = "weather-search"
    searchContainer.innerHTML = `
      <input type="text" placeholder="Введите город..." id="city-input-${this.id}">
      <button id="search-btn-${this.id}">Поиск</button>
    `

    const weatherInfo = document.createElement("div")
    weatherInfo.className = "weather-info"
    weatherInfo.innerHTML = '<div class="loading">Загрузка погоды...</div>'

    this.contentElement.appendChild(searchContainer)
    this.contentElement.appendChild(weatherInfo)
    this.weatherInfo = weatherInfo

    const searchBtn = searchContainer.querySelector(`#search-btn-${this.id}`)
    const cityInput = searchContainer.querySelector(`#city-input-${this.id}`)

    searchBtn.addEventListener("click", () => this.searchCity(cityInput.value))
    cityInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") this.searchCity(cityInput.value)
    })

    this.fetchWeather()

    return this.element
  }

  async searchCity(cityName) {
    if (!cityName.trim()) return

    try {
      this.weatherInfo.innerHTML = '<div class="loading">Поиск города...</div>'

      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=ru&format=json`,
      )
      const geoData = await geoResponse.json()

      if (!geoData.results || geoData.results.length === 0) {
        this.weatherInfo.innerHTML = '<div class="error">Город не найден</div>'
        return
      }

      this.currentCity = geoData.results[0].name
      this.currentLat = geoData.results[0].latitude
      this.currentLon = geoData.results[0].longitude

      await this.fetchWeather()
    } catch (error) {
      this.weatherInfo.innerHTML = '<div class="error">Ошибка поиска города</div>'
      console.error("Error searching city:", error)
    }
  }

  async fetchWeather() {
    try {
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${this.currentLat}&longitude=${this.currentLon}&current_weather=true`,
      )
      const data = await response.json()

      const temp = Math.round(data.current_weather.temperature)
      const weatherCode = data.current_weather.weathercode
      const description = this.getWeatherDescription(weatherCode)

      this.weatherInfo.innerHTML = `
        <div class="weather-location">${this.currentCity}</div>
        <div class="weather-temp">${temp}°C</div>
        <div class="weather-description">${description}</div>
      `
    } catch (error) {
      this.weatherInfo.innerHTML = '<div class="error">Ошибка загрузки погоды</div>'
      console.error("Error fetching weather:", error)
    }
  }

  getWeatherDescription(code) {
    const descriptions = {
      0: "Ясно",
      1: "Преимущественно ясно",
      2: "Переменная облачность",
      3: "Пасмурно",
      45: "Туман",
      48: "Изморозь",
      51: "Легкая морось",
      53: "Морось",
      55: "Сильная морось",
      61: "Небольшой дождь",
      63: "Дождь",
      65: "Сильный дождь",
      71: "Небольшой снег",
      73: "Снег",
      75: "Сильный снег",
      77: "Град",
      80: "Ливень",
      81: "Сильный ливень",
      82: "Очень сильный ливень",
      85: "Снегопад",
      86: "Сильный снегопад",
      95: "Гроза",
      96: "Гроза с градом",
      99: "Сильная гроза с градом",
    }
    return descriptions[code] || "Неизвестно"
  }
}
