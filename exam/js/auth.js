// Authentication functionality with localStorage
document.addEventListener("DOMContentLoaded", () => {
  // Initialize users array in localStorage if it doesn't exist
  if (!localStorage.getItem("users")) {
    localStorage.setItem("users", JSON.stringify([]))
  }

  // Register form
  const registerForm = document.getElementById("registerForm")
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault()

      // Reset errors
      document.querySelectorAll(".error-message").forEach((msg) => {
        msg.classList.remove("show")
      })
      document.querySelectorAll(".form-input").forEach((input) => {
        input.classList.remove("error")
      })

      let isValid = true

      const name = document.getElementById("registerName").value.trim()
      const email = document.getElementById("registerEmail").value.trim()
      const password = document.getElementById("registerPassword").value
      const passwordConfirm = document.getElementById("registerPasswordConfirm").value

      // Validate name
      if (!name) {
        showError("registerName", "registerNameError")
        isValid = false
      }

      // Validate email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!email || !emailRegex.test(email)) {
        showError("registerEmail", "registerEmailError")
        isValid = false
      }

      // Validate password
      if (password.length < 6) {
        showError("registerPassword", "registerPasswordError")
        isValid = false
      }

      // Validate password confirmation
      if (password !== passwordConfirm) {
        showError("registerPasswordConfirm", "registerPasswordConfirmError")
        isValid = false
      }

      if (isValid) {
        const users = JSON.parse(localStorage.getItem("users"))

        // Check if user already exists
        if (users.find((u) => u.email === email)) {
          document.getElementById("registerError").classList.remove("hidden")
          setTimeout(() => {
            document.getElementById("registerError").classList.add("hidden")
          }, 3000)
          return
        }

        // Add new user
        users.push({ name, email, password })
        localStorage.setItem("users", JSON.stringify(users))

        // Show success and redirect
        document.getElementById("registerSuccess").classList.remove("hidden")
        setTimeout(() => {
          window.location.href = "login.html"
        }, 2000)
      }
    })
  }

  // Login form
  const loginForm = document.getElementById("loginForm")
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault()

      // Reset errors
      document.querySelectorAll(".error-message").forEach((msg) => {
        msg.classList.remove("show")
      })
      document.querySelectorAll(".form-input").forEach((input) => {
        input.classList.remove("error")
      })

      const email = document.getElementById("loginEmail").value.trim()
      const password = document.getElementById("loginPassword").value

      let isValid = true

      if (!email) {
        showError("loginEmail", "loginEmailError")
        isValid = false
      }

      if (!password) {
        showError("loginPassword", "loginPasswordError")
        isValid = false
      }

      if (isValid) {
        const users = JSON.parse(localStorage.getItem("users"))
        const user = users.find((u) => u.email === email && u.password === password)

        if (user) {
          // Set current user
          localStorage.setItem("currentUser", JSON.stringify({ name: user.name, email: user.email }))
          window.location.href = "index.html"
        } else {
          document.getElementById("loginError").classList.remove("hidden")
          setTimeout(() => {
            document.getElementById("loginError").classList.add("hidden")
          }, 3000)
        }
      }
    })
  }
})

function showError(inputId, errorId) {
  const input = document.getElementById(inputId)
  const error = document.getElementById(errorId)
  input.classList.add("error")
  error.classList.add("show")
}
