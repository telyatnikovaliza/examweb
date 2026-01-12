import Dashboard from "./Dashboard.js"

document.addEventListener("DOMContentLoaded", () => {
  const dashboard = new Dashboard("dashboard")

  const controls = document.querySelector(".controls")
  controls.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const widgetType = e.target.dataset.widget
      if (widgetType) {
        dashboard.addWidget(widgetType)
      }
    }
  })

  // Back to menu button
  document.getElementById("back-to-menu").addEventListener("click", () => {
    window.location.href = "../../menu-index.html"
  })

  // Add default widgets
  dashboard.addWidget("clock")
  dashboard.addWidget("todo")
})
