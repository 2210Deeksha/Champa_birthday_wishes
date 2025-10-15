// Countdown Timer
const targetDate = new Date("2025-07-31T00:00:00").getTime();

const timer = setInterval(() => {
  const now = new Date().getTime();
  const distance = targetDate - now;

  const d = Math.floor(distance / (1000 * 60 * 60 * 24));
  const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("timer").innerText = `${d}d ${h}h ${m}m ${s}s`;

  if (distance < 0) {
    clearInterval(timer);
    document.getElementById("timer").innerText = "It's your birthday! 🎉🎂";
    showBirthdayBanner?.(); // Call only if defined
  }
}, 1000);

// Flower Animation
function createFlower() {
  const flower = document.createElement("img");
  flower.src = "images/flower.png";
  flower.classList.add("flower");
  flower.style.left = Math.random() * window.innerWidth + "px";
  document.querySelector(".flower-container").appendChild(flower);

  setTimeout(() => {
    flower.remove();
  }, 5000);
}
setInterval(createFlower, 500);

// Typewriter Effect
const message = "Wishing you a day filled with love, laughter, and happiness! 🌟💖";
let i = 0;
function typeWriter() {
  if (i < message.length) {
    document.getElementById("typedMessage").innerHTML += message.charAt(i);
    i++;
    setTimeout(typeWriter, 50);
  }
}

// Lightbox
function openLightbox(src) {
  document.getElementById("lightbox-img").src = src;
  document.getElementById("lightbox").style.display = "flex";
}
function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}
function handleImageClick(src, message) {
  alert(message);
  openLightbox(src);
}

// Music Button
window.addEventListener("DOMContentLoaded", () => {
  const musicBtn = document.getElementById('musicBtn');
  const bgMusic = document.getElementById('bgMusic');
  let isPlaying = false;

  musicBtn.addEventListener('click', () => {
    if (!isPlaying) {
      bgMusic.play();
      musicBtn.textContent = '⏸️ Pause Music';
    } else {
      bgMusic.pause();
      musicBtn.textContent = '🎵 Play Music';
    }
    isPlaying = !isPlaying;
  });

  confetti?.(); // Trigger confetti if defined
  typeWriter(); // Start typing
});
