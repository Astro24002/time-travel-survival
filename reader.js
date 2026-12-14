const menu = document.querySelector("details")
document.addEventListener("click", event => {
  if (!menu.contains(event.target) || event.target.closest("a")) menu.open = false
})
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false
    menu.querySelector("summary").focus()
  }
})

const theme = document.querySelector("#theme")
theme.addEventListener("click", () => {
  const night = document.documentElement.classList.toggle("night")
  theme.setAttribute("aria-pressed", String(night))
  theme.querySelector("use").setAttribute("href", night ? "#sun" : "#moon")
  theme.title = night ? "日间阅读" : "夜间阅读"
})

const article = document.querySelector("article")
const smaller = document.querySelector("#smaller")
const larger = document.querySelector("#larger")
function resizeText(delta) {
  const size = parseFloat(getComputedStyle(article).fontSize) + delta
  article.style.setProperty("--size", size + "px")
  smaller.disabled = size <= 15
  larger.disabled = size >= 25
  markSection()
}
smaller.addEventListener("click", () => resizeText(-2))
larger.addEventListener("click", () => resizeText(2))

const sections = [...article.querySelectorAll("section")]
const links = document.querySelectorAll('nav a')
function markSection() {
  const current = sections.filter(section => section.getBoundingClientRect().top <= 150).pop() || sections[0]
  for (const link of links) {
    if (link.hash === "#" + current.id) link.setAttribute("aria-current", "location")
    else link.removeAttribute("aria-current")
  }
}
window.addEventListener("scroll", markSection, { passive: true })
window.addEventListener("resize", markSection)
markSection()
