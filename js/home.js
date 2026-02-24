const text = "Learn • Practice • Visualize Data Structures";
let i = 0;
const el = document.querySelector(".typing");

function type() {
  if (i <= text.length) {
    el.innerText = text.slice(0, i++);
    setTimeout(type, 60);
  }
}
type();
document.querySelectorAll(".stat h2").forEach(el => {
  let target = +el.dataset.count;
  let count = 0;
  let step = Math.ceil(target / 40);

  let interval = setInterval(() => {
    count += step;
    if (count >= target) {
      el.innerText = target;
      clearInterval(interval);
    } else {
      el.innerText = count;
    }
  }, 40);
});
const glow = document.querySelector(".cursor-glow");
document.addEventListener("mousemove", e => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});
