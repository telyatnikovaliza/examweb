export default class UIComponent {
  constructor(title, id) {
    this.title = title
    this.id = id || `widget-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    this.element = null
  }

  render() {
    const widget = document.createElement("div")
    widget.className = "widget"
    widget.id = this.id

    const header = document.createElement("div")
    header.className = "widget-header"

    const titleElement = document.createElement("h3")
    titleElement.textContent = this.title

    const closeButton = document.createElement("button")
    closeButton.className = "widget-close"
    closeButton.textContent = "×"
    closeButton.onclick = () => this.onClose()

    header.appendChild(titleElement)
    header.appendChild(closeButton)

    const content = document.createElement("div")
    content.className = "widget-content"

    widget.appendChild(header)
    widget.appendChild(content)

    this.element = widget
    this.contentElement = content

    return widget
  }

  onClose() {
    // Override in subclasses if needed
  }

  destroy() {
    if (this.element && this.element.parentNode) {
      this.element.remove()
    }
    this.cleanup()
  }

  cleanup() {
    // Override in subclasses to clean up event listeners, intervals, etc.
  }
}
