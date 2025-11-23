// Minimal JavaScript for UI enhancements

document.addEventListener("DOMContentLoaded", () => {
  // Add smooth transitions for tap interactions
  const cards = document.querySelectorAll(".stat-card, .track-item, .artist-item, .location-item, .story-track-card")

  cards.forEach((card) => {
    card.addEventListener("touchstart", function () {
      this.style.opacity = "0.7"
    })

    card.addEventListener("touchend", function () {
      this.style.opacity = "1"
    })

    card.addEventListener("touchcancel", function () {
      this.style.opacity = "1"
    })
  })

  // Highlight active navigation item based on current page
  const currentPage = window.location.pathname.split("/").pop() || "index.html"
  const navItems = document.querySelectorAll(".nav-item")

  navItems.forEach((item) => {
    const href = item.getAttribute("href")
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
      item.classList.add("active")
    } else {
      item.classList.remove("active")
    }
  })

  // Add subtle animation to equalizer bars on home page
  const bars = document.querySelectorAll(".equalizer .bar")
  if (bars.length > 0) {
    setInterval(() => {
      bars.forEach((bar) => {
        const randomHeight = Math.random() * 60 + 30
        bar.style.height = randomHeight + "%"
        bar.style.transition = "height 0.3s ease"
      })
    }, 800)
  }

  // Prevent default drag behavior on images
  const images = document.querySelectorAll("img")
  images.forEach((img) => {
    img.addEventListener("dragstart", (e) => e.preventDefault())
  })
})
