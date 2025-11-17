/* =========================================================
    GENERATE FLOATING BACKGROUND PARTICLES
   ========================================================= */
const particleCount = 50;

for (let i = 0; i < particleCount; i++) {
  const particle = document.createElement("div");
  particle.classList.add("particle");

  particle.style.left = Math.random() * window.innerWidth + "px";
  particle.style.top = Math.random() * window.innerHeight + "px";
  particle.style.width = Math.random() * 8 + 2 + "px";
  particle.style.height = particle.style.width;
  particle.style.animationDuration = Math.random() * 5 + 5 + "s";

  document.body.appendChild(particle);
}

/* =========================================================
    FEEDBACK FORM POPUP
   ========================================================= */
const form = document.getElementById("feedbackForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nameInput = document.getElementById("name");
    const name = nameInput ? nameInput.value : "User";

    alert(`Thank you for your feedback, ${name}!`);
    form.reset();
  });
}

/* =========================================================
    SLIDE-UP ANIMATION WHEN SCROLLING
   ========================================================= */

const animatedCards = document.querySelectorAll(".card-animate");

function checkCards() {
  const triggerBottom = window.innerHeight * 0.85;

  animatedCards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;

    if (cardTop < triggerBottom) {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }
  });
}

window.addEventListener("scroll", checkCards);
checkCards(); // trigger on load

/* =========================================================
    OPTIONAL: CLOUD FLOAT SPEED CONTROL (Effects)
   ========================================================= */
// You can adjust cloud speeds here
const clouds = document.querySelectorAll(".cloud");

clouds.forEach((cloud, index) => {
  cloud.style.animationDuration = `${30 + index * 10}s`;
});