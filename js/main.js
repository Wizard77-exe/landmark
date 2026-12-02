const menuToggle = document.querySelector('.menu-toggle')
const nav = document.querySelector('.top-nav')
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true'
  menuToggle.setAttribute('aria-expanded', String(!open))
  nav.classList.toggle('nav-open', !open)
})
nav.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    nav.classList.remove('nav-open')
    menuToggle.setAttribute('aria-expanded', 'false')
  })
)
const revealObserver = new IntersectionObserver(
  entries =>
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        revealObserver.unobserve(entry.target)
      }
    }),
  { threshold: 0.12 }
)
document.querySelectorAll('.section,.landmark-card,.closing').forEach(el => {
  el.classList.add('reveal')
  revealObserver.observe(el)
})
