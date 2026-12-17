// Typing effect: edit these titles
const words = const words = ["an Aspiring Full-Stack Developer", "a Software Development Enthusiast", "an E&TC Engineering Student"];
const typed = document.getElementById("typed");
let word = 0, letters = 0, deleting = false;

function type() {
  letters += deleting ? -1 : 1;
  typed.textContent = words[word].slice(0, letters);
  let wait = deleting ? 40 : 80;
  if (!deleting && letters === words[word].length) {
    deleting = true;
    wait = 1600;
  } else if (deleting && letters === 0) {
    deleting = false;
    word = (word + 1) % words.length;
  }
  setTimeout(type, wait);
}
type();

// Mobile menu
const menu = document.getElementById("menu");
const links = document.getElementById("links");
menu.onclick = () => menu.setAttribute("aria-expanded", links.classList.toggle("open"));
links.onclick = () => {
  links.classList.remove("open");
  menu.setAttribute("aria-expanded", false);
};

// Scroll reveal
document.documentElement.classList.add("js");
const reveal = new IntersectionObserver(items => items.forEach(i => {
  if (i.isIntersecting) i.target.classList.add("visible");
}), { threshold: 0.05 });
document.querySelectorAll(".reveal").forEach(s => reveal.observe(s));

// Active link and back-to-top button
function onScroll() {
  let current = "home";
  document.querySelectorAll("section").forEach(s => {
    if (s.getBoundingClientRect().top < window.innerHeight / 3) current = s.id;
  });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) current = "resume";
  links.querySelectorAll("a").forEach(a => a.classList.toggle("active", a.hash === "#" + current));
  document.getElementById("top").classList.toggle("show", window.scrollY > 500);
}
window.addEventListener("scroll", onScroll);
onScroll();

// Contact form: opens the visitor's email app
document.getElementById("form").onsubmit = e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const subject = encodeURIComponent("Portfolio message from " + d.get("name"));
  const body = encodeURIComponent(d.get("message") + "\n\nReply to: " + d.get("email"));
  location.href = `mailto:bhaktik995@gmail.com?subject=${subject}&body=${body}`;
};