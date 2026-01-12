// Mobile menu toggle
document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn")
  const navMenu = document.querySelector(".nav-menu")

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => {
      navMenu.classList.toggle("active")
      mobileMenuBtn.classList.toggle("active")
    })
  }

  // Check authentication status
  checkAuth()

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href")
      if (href !== "#" && href !== "") {
        e.preventDefault()
        const target = document.querySelector(href)
        if (target) {
          target.scrollIntoView({
            behavior: "smooth",
            block: "start",
          })
        }
      }
    })
  })

  // Add fade-in animation on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in-up")
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  document.querySelectorAll(".glass").forEach((el) => {
    observer.observe(el)
  })
})

// Check if user is logged in
function checkAuth() {
  const authButtons = document.getElementById("authButtons")
  if (!authButtons) return

  const currentUser = localStorage.getItem("currentUser")

  if (currentUser) {
    const user = JSON.parse(currentUser)
    authButtons.innerHTML = `
            <div class="user-menu">
                <button class="user-menu-btn" id="userMenuBtn">
                    <span>${user.name}</span>
                    <span>▼</span>
                </button>
                <div class="user-dropdown" id="userDropdown">
                    <button onclick="logout()">Выйти</button>
                </div>
            </div>
        `

    // Toggle user dropdown
    const userMenuBtn = document.getElementById("userMenuBtn")
    const userDropdown = document.getElementById("userDropdown")

    userMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation()
      userDropdown.classList.toggle("show")
    })

    // Close dropdown when clicking outside
    document.addEventListener("click", () => {
      userDropdown.classList.remove("show")
    })
  }
}

// Logout function
function logout() {
  localStorage.removeItem("currentUser")
  window.location.href = "index.html"
}
