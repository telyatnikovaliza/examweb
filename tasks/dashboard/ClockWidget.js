import UIComponent from "./UIComponent.js"

export default class ClockWidget extends UIComponent {
  constructor() {
    super("Часы")
    this.interval = null
  }

  render() {
    super.render()

    const clockDisplay = document.createElement("div")
    clockDisplay.className = "clock-display"

    const timeElement = document.createElement("div")
    timeElement.className = "clock-time"

    const dateElement = document.createElement("div")
    dateElement.className = "clock-date"

    clockDisplay.appendChild(timeElement)
    clockDisplay.appendChild(dateElement)
    this.contentElement.appendChild(clockDisplay)

    this.timeElement = timeElement
    this.dateElement = dateElement

    this.updateTime()
    this.interval = setInterval(() => this.updateTime(), 1000)

    return this.element
  }

  updateTime() {
    const now = new Date()

    const hours = String(now.getHours()).padStart(2, "0")
    const minutes = String(now.getMinutes()).padStart(2, "0")
    const seconds = String(now.getSeconds()).padStart(2, "0")

    this.timeElement.textContent = `${hours}:${minutes}:${seconds}`

    const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" }
    this.dateElement.textContent = now.toLocaleDateString("ru-RU", options)
  }

  cleanup() {
    if (this.interval) {
      clearInterval(this.interval)
    }
  }
}
