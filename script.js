
// Geri sayım
const weddingDate = new Date("Oct 4, 2025 19:00:00").getTime();
const countdownEl = document.getElementById("countdown");

const x = setInterval(function() {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  countdownEl.innerHTML = days + "g " + hours + "s " + minutes + "d " + seconds + "sn ";

  if (distance < 0) {
    clearInterval(x);
    countdownEl.innerHTML = "Başladı!";
  }
}, 1000);
