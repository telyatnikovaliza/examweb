import UIComponent from "./UIComponent.js"

export default class ToDoWidget extends UIComponent {
  constructor() {
    super("Список дел")
    this.tasks = []
  }

  render() {
    super.render()

    const inputContainer = document.createElement("div")
    inputContainer.className = "todo-input"

    const input = document.createElement("input")
    input.type = "text"
    input.placeholder = "Новая задача..."

    const addButton = document.createElement("button")
    addButton.textContent = "Добавить"
    addButton.onclick = () => this.addTask(input.value)

    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        this.addTask(input.value)
      }
    })

    inputContainer.appendChild(input)
    inputContainer.appendChild(addButton)

    const taskList = document.createElement("ul")
    taskList.className = "todo-list"

    this.contentElement.appendChild(inputContainer)
    this.contentElement.appendChild(taskList)

    this.input = input
    this.taskList = taskList

    return this.element
  }

  addTask(text) {
    if (!text.trim()) return

    const task = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
    }

    this.tasks.push(task)
    this.renderTask(task)
    this.input.value = ""
  }

  renderTask(task) {
    const li = document.createElement("li")
    li.className = "todo-item"
    li.dataset.id = task.id
    if (task.completed) li.classList.add("completed")

    const checkbox = document.createElement("input")
    checkbox.type = "checkbox"
    checkbox.checked = task.completed
    checkbox.onchange = () => this.toggleTask(task.id)

    const span = document.createElement("span")
    span.textContent = task.text

    const deleteBtn = document.createElement("button")
    deleteBtn.textContent = "×"
    deleteBtn.onclick = () => this.deleteTask(task.id)

    li.appendChild(checkbox)
    li.appendChild(span)
    li.appendChild(deleteBtn)

    this.taskList.appendChild(li)
  }

  toggleTask(taskId) {
    const task = this.tasks.find((t) => t.id === taskId)
    if (task) {
      task.completed = !task.completed
      const li = this.taskList.querySelector(`[data-id="${taskId}"]`)
      if (li) {
        li.classList.toggle("completed")
      }
    }
  }

  deleteTask(taskId) {
    this.tasks = this.tasks.filter((t) => t.id !== taskId)
    const li = this.taskList.querySelector(`[data-id="${taskId}"]`)
    if (li) {
      li.remove()
    }
  }
}
