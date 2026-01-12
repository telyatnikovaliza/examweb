import UIComponent from "./UIComponent.js"

export default class RandomFactWidget extends UIComponent {
  constructor() {
    super("Случайный факт")
  }

  render() {
    super.render()

    const factText = document.createElement("div")
    factText.className = "fact-text"
    factText.innerHTML = '<div class="loading">Загрузка факта...</div>'

    const btn = document.createElement("button")
    btn.className = "fact-btn"
    btn.textContent = "Новый факт"
    btn.addEventListener("click", () => this.fetchFact())

    this.contentElement.appendChild(factText)
    this.contentElement.appendChild(btn)
    this.factText = factText

    this.fetchFact()

    return this.element
  }

  async fetchFact() {
    try {
      this.factText.innerHTML = '<div class="loading">Загрузка...</div>'

      const response = await fetch("https://uselessfacts.jsph.pl/api/v2/facts/random?language=en")
      const data = await response.json()

      this.factText.textContent = data.text
    } catch (error) {
      this.factText.innerHTML = '<div class="error">Ошибка загрузки факта</div>'
      console.error("Error fetching fact:", error)
    }
  }
}
