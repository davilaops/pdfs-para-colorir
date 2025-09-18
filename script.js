// Countdown Timer
function initCountdown() {
  // Set target time (24 hours from now)
  const now = new Date().getTime()
  const targetTime = now + 24 * 60 * 60 * 1000 // 24 hours from now

  function updateCountdown() {
    const currentTime = new Date().getTime()
    const timeRemaining = targetTime - currentTime

    if (timeRemaining > 0) {
      const hours = Math.floor(timeRemaining / (1000 * 60 * 60))
      const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000)

      // Update main countdown
      document.getElementById("hours").textContent = hours.toString().padStart(2, "0")
      document.getElementById("minutes").textContent = minutes.toString().padStart(2, "0")
      document.getElementById("seconds").textContent = seconds.toString().padStart(2, "0")

      // Update final countdown
      document.getElementById("final-hours").textContent = hours.toString().padStart(2, "0")
      document.getElementById("final-minutes").textContent = minutes.toString().padStart(2, "0")
      document.getElementById("final-seconds").textContent = seconds.toString().padStart(2, "0")
    } else {
      // Timer expired
      document.getElementById("hours").textContent = "00"
      document.getElementById("minutes").textContent = "00"
      document.getElementById("seconds").textContent = "00"
      document.getElementById("final-hours").textContent = "00"
      document.getElementById("final-minutes").textContent = "00"
      document.getElementById("final-seconds").textContent = "00"
    }
  }

  // Update immediately and then every second
  updateCountdown()
  setInterval(updateCountdown, 1000)
}

// Purchase Handler
function handlePurchase() {
  alert(
    "🎉 Redirecionando para o pagamento seguro!\n\nVocê será direcionado para nossa página de checkout segura onde poderá finalizar sua compra com cartão de crédito, PIX ou boleto.\n\n✅ Download imediato após confirmação do pagamento\n✅ Garantia de 7 dias\n✅ Suporte 24 horas",
  )
}

// Smooth Scroll
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }
}

// Initialize when page loads
document.addEventListener("DOMContentLoaded", () => {
  initCountdown()
})

// Add some interactive effects
document.addEventListener("DOMContentLoaded", () => {
  // Add hover effects to cards
  const cards = document.querySelectorAll(".product-card, .benefit-card, .testimonial-card")

  cards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-5px)"
    })

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)"
    })
  })

  // Add click effects to buttons
  const buttons = document.querySelectorAll("button")

  buttons.forEach((button) => {
    button.addEventListener("click", function () {
      this.style.transform = "scale(0.95)"
      setTimeout(() => {
        this.style.transform = ""
      }, 150)
    })
  })
})
