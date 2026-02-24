// load sounds
const clickSound = new Audio("../sounds/click.mp3");
const keySound = new Audio("../sounds/key.mp3");

// button click sound
document.addEventListener("click", () => {
  clickSound.currentTime = 0;
  clickSound.play().catch(() => {});
});

// keyboard sound
document.addEventListener("keydown", () => {
  keySound.currentTime = 0;
  keySound.play().catch(() => {});
});
