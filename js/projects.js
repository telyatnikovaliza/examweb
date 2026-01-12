// Project filtering
document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn")
  const projectCards = document.querySelectorAll(".project-card")

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Remove active class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove("active"))
      // Add active class to clicked button
      this.classList.add("active")

      const filter = this.getAttribute("data-filter")

      projectCards.forEach((card) => {
        const tags = card.getAttribute("data-tags")

        if (filter === "all" || (tags && tags.includes(filter))) {
          card.style.display = "block"
          card.style.animation = "fadeInUp 0.6s ease-out"
        } else {
          card.style.display = "none"
        }
      })
    })
  })
})
