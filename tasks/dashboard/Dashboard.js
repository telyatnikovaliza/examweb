import ToDoWidget from "./ToDoWidget.js"
import QuoteWidget from "./QuoteWidget.js"
import WeatherWidget from "./WeatherWidget.js"
import NewsWidget from "./NewsWidget.js"
import ClockWidget from "./ClockWidget.js"
import RandomFactWidget from "./RandomFactWidget.js"

export default class Dashboard {
  constructor(containerId) {
    this.container = document.getElementById(containerId)
    this.widgets = []
    this.widgetTypes = {
      todo: ToDoWidget,
      quote: QuoteWidget,
      weather: WeatherWidget,
      news: NewsWidget,
      clock: ClockWidget,
      fact: RandomFactWidget,
    }
  }

  addWidget(widgetType) {
    const WidgetClass = this.widgetTypes[widgetType]
    if (!WidgetClass) {
      console.error(`Unknown widget type: ${widgetType}`)
      return
    }

    const widget = new WidgetClass()
    widget.onClose = () => this.removeWidget(widget.id)

    const widgetElement = widget.render()
    this.container.appendChild(widgetElement)
    this.widgets.push(widget)

    return widget
  }

  removeWidget(widgetId) {
    const index = this.widgets.findIndex((w) => w.id === widgetId)
    if (index !== -1) {
      const widget = this.widgets[index]
      widget.destroy()
      this.widgets.splice(index, 1)
    }
  }

  clear() {
    this.widgets.forEach((widget) => widget.destroy())
    this.widgets = []
  }
}
