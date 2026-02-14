const sections = document.querySelector("#section--2");
const nav = document.querySelector(".nav");
const btnScrolled = document.querySelector(".btn--scroll-to");
const guessNumber = document.querySelector(".guess-number");
const library = document.querySelector(".library");
const seeMore = document.querySelector(".see-more");
const seeLess = document.querySelector(".see-less");
// const comfort = document.querySelector(".eye-comfort");
const darkMode = document.querySelector(".dark-button");
const body = document.body;
const a = 10;
// dark.classList.add("hidden");
darkMode.addEventListener("click", function () {
  body.classList.toggle("dark-mode");
  if (body.classList.contains("dark-mode")) {
    darkMode.innerText = "toggle light mode";
  } else {
    darkMode.innerText = "toggle dark mode";
  }
  console.log("hello");
});
guessNumber.classList.add("hidden");
library.classList.add("hidden");
seeLess.classList.add("hidden");
seeMore.addEventListener("click", function () {
  guessNumber.classList.remove("hidden");
  library.classList.remove("hidden");
  seeMore.classList.add("hidden");
  seeLess.classList.remove("hidden");
});
seeLess.addEventListener("click", function () {
  guessNumber.classList.add("hidden");
  library.classList.add("hidden");
  seeMore.classList.remove("hidden");
  seeLess.classList.add("hidden");
});

document.querySelector(".nav__links").addEventListener("click", function (e) {
  if (e.target.classList.contains("nav__link")) {
    console.log("clicked");
  }
  console.log("nav");
});
btnScrolled.addEventListener("click", function (e) {
  e.preventDefault();
  const stored = sections.getBoundingClientRect();
  sections.scrollIntoView({ behavior: "smooth" });
});
// window.location.reload();
const intialcords = sections.getBoundingClientRect();
window.addEventListener("scroll", function (e) {
  console.log(this.window.scrollY);
  //console.log(intialcords);
  if (window.scrollY > intialcords.top) nav.classList.add("sticky");
  else nav.classList.remove("sticky");
});

nav.addEventListener("click", function (e) {
  if (e.target.classList.contains("nav__link")) {
    const section = document.querySelector(e.target.getAttribute("href"));
    const coords = section.getBoundingClientRect();
    section.scrollIntoView({ behavior: "smooth" });
    console.log(section);
  }
});
