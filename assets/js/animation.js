// HERO TEXT ANIMATION (typewriter effect)
const element = document.getElementById("animatedText");

// Detect language and set appropriate text
const isPortuguese = document.documentElement.lang === "pt";
const text = isPortuguese 
  ? "BOA COMIDA.\nÓTIMOS MOMENTOS."
  : "GOOD FOOD.\nGREAT MOMENTS.";

let index = 0;

function typeEffect() {
  if (index < text.length) {
    if (text.charAt(index) === "\n") {
      element.innerHTML += "<br>";
    } else {
      element.innerHTML += text.charAt(index);
    }
    index++;
    setTimeout(typeEffect, 40);
  }
}

element.innerHTML = "";
typeEffect();


// SCROLL REVEAL ANIMATION
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  reveals.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);