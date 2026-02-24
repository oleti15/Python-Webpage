const chars = "0123456789abcdefghijklmnopqrstuvwxyz,";
const kb = document.getElementById("keyboard");

chars.split("").forEach(c => {
  const key = document.createElement("div");
  key.className = "key";
  key.innerText = c;

  key.onclick = () => {
    input.value += c;
  };

  kb.appendChild(key);
});

/* SPACE KEY */
const space = document.createElement("div");
space.className = "key space";
space.innerText = "SPACE";

space.onclick = () => {
  input.value += " ";
};

kb.appendChild(space);
document.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const href = link.href;

    document.body.style.opacity = "0";
    document.body.style.transform = "translateY(10px)";

    setTimeout(() => {
      window.location.href = href;
    }, 300);
  });
});
key.onclick = () => {
  input.value += c;

  playKeySound();          // 🔊 SOUND
  key.classList.add("active");

  setTimeout(() => {
    key.classList.remove("active");
  }, 100);
};
