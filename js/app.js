/** Shown in the site footer on every page. */
const SITE_AUTHOR = 'Zari Yashfeen'

const links = document.querySelector('.nav-links')
const navBtn = document.querySelector('.nav-btn')
if (navBtn && links) {
  navBtn.addEventListener('click', () => links.classList.toggle('show-links'))
}

const dateEl = document.querySelector('#date')
if (dateEl) dateEl.textContent = new Date().getFullYear()

document.querySelectorAll('.footer-author').forEach(function (el) {
  el.textContent = SITE_AUTHOR
})

const themeIconSun =
  '<svg class="theme-toggle__icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>'
const themeIconMoon =
  '<svg class="theme-toggle__icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'

function applyTheme(mode) {
  const root = document.documentElement
  root.setAttribute('data-theme', mode)
  root.style.colorScheme = mode === 'light' ? 'light' : 'dark'
  try {
    localStorage.setItem('flavourEscapeTheme', mode)
  } catch (e) {}
  const btn = document.getElementById('theme-toggle')
  if (!btn) return
  const isDark = mode === 'dark'
  btn.setAttribute(
    'aria-label',
    isDark ? 'Switch to light mode' : 'Switch to dark mode'
  )
  btn.innerHTML = isDark ? themeIconSun : themeIconMoon
}

;(function setupThemeToggle() {
  if (document.getElementById('theme-toggle')) return

  const mode =
    document.documentElement.getAttribute('data-theme') || 'dark'
  const btn = document.createElement('button')
  btn.id = 'theme-toggle'
  btn.type = 'button'
  btn.className = 'theme-toggle'
  btn.setAttribute(
    'aria-label',
    mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
  )
  btn.innerHTML = mode === 'dark' ? themeIconSun : themeIconMoon

  const contactLink = document.querySelector('.contact-link')
  if (contactLink && contactLink.parentNode) {
    const wrapper = document.createElement('div')
    wrapper.className = 'nav-actions'
    contactLink.parentNode.insertBefore(wrapper, contactLink)
    wrapper.appendChild(btn)
    wrapper.appendChild(contactLink)
  } else {
    const navHeader = document.querySelector('.nav-header')
    if (!navHeader) return
    const burger = navHeader.querySelector('.nav-btn')
    if (burger) navHeader.insertBefore(btn, burger)
    else navHeader.appendChild(btn)
  }

  btn.addEventListener('click', function () {
    const next =
      document.documentElement.getAttribute('data-theme') === 'light'
        ? 'dark'
        : 'light'
    applyTheme(next)
  })
})()

;(function markCurrentNav() {
  var path = window.location.pathname.replace(/\\/g, '/')
  var segments = path.split('/').filter(Boolean)
  var file = segments.length ? segments[segments.length - 1] : ''
  if (!file || !file.includes('.')) file = 'index.html'

  document.querySelectorAll('a.nav-link[href]').forEach(function (a) {
    var href = (a.getAttribute('href') || '').trim()
    if (href === file) {
      a.classList.add('nav-link--current')
      a.setAttribute('aria-current', 'page')
    }
  })

  if (file.indexOf('recipe-') === 0 || file === 'tag-template.html') {
    document.querySelectorAll('a.nav-link[href="recipes.html"]').forEach(function (a) {
      a.classList.add('nav-link--current')
      a.setAttribute('aria-current', 'page')
    })
  }

  if (file === 'contact.html') {
    var cta = document.querySelector('.contact-link a.btn')
    if (cta) {
      cta.classList.add('btn--current-page')
      cta.setAttribute('aria-current', 'page')
    }
  }
})()
