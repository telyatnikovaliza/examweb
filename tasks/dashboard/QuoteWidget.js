import UIComponent from "./UIComponent.js"

export default class QuoteWidget extends UIComponent {
  constructor() {
    super("Цитата дня")
  }

  render() {
    super.render()

    const quoteText = document.createElement("div")
    quoteText.className = "quote-text"
    quoteText.textContent = "Загрузка цитаты..."

    const quoteAuthor = document.createElement("div")
    quoteAuthor.className = "quote-author"

    const refreshBtn = document.createElement("button")
    refreshBtn.className = "quote-btn"
    refreshBtn.textContent = "Обновить цитату"
    refreshBtn.onclick = () => this.fetchQuote()

    this.contentElement.appendChild(quoteText)
    this.contentElement.appendChild(quoteAuthor)
    this.contentElement.appendChild(refreshBtn)

    this.quoteText = quoteText
    this.quoteAuthor = quoteAuthor

    this.fetchQuote()

    return this.element
  }

  async fetchQuote() {
    try {
      this.quoteText.textContent = "Загрузка..."
      this.quoteAuthor.textContent = ""

      const response = await fetch("https://api.quotable.io/random")
      const data = await response.json()

      this.quoteText.textContent = `"${data.content}"`
      this.quoteAuthor.textContent = `— ${data.author}`
    } catch (error) {
      this.quoteText.textContent = "Ошибка загрузки цитаты"
      this.quoteAuthor.textContent = ""
      console.error("Error fetching quote:", error)
    }
  }
}
