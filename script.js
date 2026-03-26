function sendMessage(e) {
  e.preventDefault();
  alert("Message sent 🚀");
}

window.addEventListener("scroll", () => {
  document.querySelectorAll("section").forEach(sec => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 300;

    if (top > offset) {
      sec.classList.add("show");
    }
  });
});

const text = "Frontend Developer | JavaScript | UI Enthusiast";
let i = 0;

function typingEffect() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typingEffect, 40);
  }
}

typingEffect();