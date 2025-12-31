const tapLayer = document.getElementById("tapLayer");
const card = document.getElementById("card");

tapLayer.addEventListener("click", () => {
  tapLayer.style.display = "none";
  card.classList.add("show");
  launchConfetti();
});

function launchConfetti() {
  for (let i = 0; i < 70; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.animationDelay = Math.random() * 2 + "s";
    c.style.setProperty("--hue", Math.random() * 360);
    document.body.appendChild(c);
  }
}
