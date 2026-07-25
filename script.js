// Typed text effect
const phrases = [
  'Desenvolvimento Full Stack',
  'Backend com PHP & MySQL',
  'Interfaces com Bootstrap',
  'Bagagem em C# .NET & Vue.js',
  'Sistemas sob medida'
]

let phraseIndex = 0
let charIndex = 0
let deleting = false
const el = document.getElementById('typed-text')

function type() {
  const current = phrases[phraseIndex]
  if (deleting) {
    el.textContent = current.slice(0, charIndex--)
    if (charIndex < 0) {
      deleting = false
      phraseIndex = (phraseIndex + 1) % phrases.length
      setTimeout(type, 500)
      return
    }
    setTimeout(type, 50)
  } else {
    el.textContent = current.slice(0, charIndex++)
    if (charIndex > current.length) {
      setTimeout(() => { deleting = true; type() }, 2000)
      return
    }
    setTimeout(type, 80)
  }
}
type()

// Navbar scroll effect
const navbar = document.getElementById('navbar')
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20)
})

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle')
const navLinks = document.querySelector('.nav-links')
toggle.addEventListener('click', () => navLinks.classList.toggle('open'))
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')))

// Scroll fade-in
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
}, { threshold: 0.1 })

document.querySelectorAll('.project-card, .skill-category, .sobre-text, .sobre-info, .contact-card').forEach(el => {
  el.classList.add('fade-in')
  observer.observe(el)
})
