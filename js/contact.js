// Contact form validation and submission
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm")

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()

      // Reset errors
      document.querySelectorAll(".error-message").forEach((msg) => {
        msg.classList.remove("show")
      })
      document.querySelectorAll(".form-input, .form-textarea").forEach((input) => {
        input.classList.remove("error")
      })

      let isValid = true

      // Validate name
      const name = document.getElementById("name")
      if (!name.value.trim()) {
        showError("name", "nameError")
        isValid = false
      }

      // Validate email
      const email = document.getElementById("email")
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!email.value.trim() || !emailRegex.test(email.value)) {
        showError("email", "emailError")
        isValid = false
      }

      // Validate service
      const service = document.getElementById("service")
      if (!service.value) {
        showError("service", "serviceError")
        isValid = false
      }

      // Validate message
      const message = document.getElementById("message")
      if (!message.value.trim()) {
        showError("message", "messageError")
        isValid = false
      }

      if (isValid) {
        // Show success message
        const successMessage = document.getElementById("successMessage")
        successMessage.classList.remove("hidden")

        // Reset form
        contactForm.reset()

        // Hide success message after 5 seconds
        setTimeout(() => {
          successMessage.classList.add("hidden")
        }, 5000)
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
