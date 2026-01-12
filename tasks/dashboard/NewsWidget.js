import UIComponent from "./UIComponent.js"

export default class NewsWidget extends UIComponent {
  constructor() {
    super("Новости")
  }

  render() {
    super.render()

    const newsList = document.createElement("div")
    newsList.className = "news-list"
    newsList.innerHTML = '<div class="loading">Загрузка новостей...</div>'

    this.contentElement.appendChild(newsList)
    this.newsList = newsList

    this.fetchNews()

    return this.element
  }

  async fetchNews() {
    try {
      const response = await fetch("https://hacker-news.firebaseio.com/v0/topstories.json")
      const storyIds = await response.json()

      const topStories = await Promise.all(
        storyIds.slice(0, 5).map(async (id) => {
          const res = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`)
          return res.json()
        }),
      )

      this.newsList.innerHTML = topStories
        .map(
          (story) => `
        <div class="news-item" onclick="window.open('${story.url || `https://news.ycombinator.com/item?id=${story.id}`}', '_blank')">
          <div class="news-title">${story.title}</div>
          <div class="news-source">Hacker News • ${story.score} points</div>
        </div>
      `,
        )
        .join("")
    } catch (error) {
      this.newsList.innerHTML = '<div class="error">Ошибка загрузки новостей</div>'
      console.error("Error fetching news:", error)
    }
  }
}
