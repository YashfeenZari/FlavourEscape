;(function () {
  var listEl = document.getElementById('tags-recipe-list')
  var headingEl = document.getElementById('tags-results-heading')
  var emptyEl = document.getElementById('tags-results-empty')
  var catalog = window.RECIPE_CATALOG
  var labels = window.RECIPE_CATEGORY_LABELS || {}

  if (!listEl || !catalog || !catalog.length) return

  function countInCategory(cat) {
    if (cat === 'all') return catalog.length
    var n = 0
    for (var i = 0; i < catalog.length; i++) {
      if (catalog[i].cats.indexOf(cat) !== -1) n++
    }
    return n
  }

  function filterByCategory(cat) {
    if (cat === 'all') return catalog.slice()
    var out = []
    for (var i = 0; i < catalog.length; i++) {
      if (catalog[i].cats.indexOf(cat) !== -1) out.push(catalog[i])
    }
    return out
  }

  function clearList() {
    while (listEl.firstChild) listEl.removeChild(listEl.firstChild)
  }

  function renderRecipeCard(r) {
    var a = document.createElement('a')
    a.href = r.href
    a.className = 'recipe'

    var img = document.createElement('img')
    img.src = r.img
    img.alt = r.alt
    img.className = 'img recipe-img'

    var h = document.createElement('h5')
    h.textContent = r.title

    var p = document.createElement('p')
    p.textContent = r.meta

    a.appendChild(img)
    a.appendChild(h)
    a.appendChild(p)
    return a
  }

  function render(cat) {
    var items = filterByCategory(cat)
    clearList()
    if (headingEl) {
      if (cat === 'all') {
        headingEl.textContent = 'All recipes'
      } else {
        headingEl.textContent = labels[cat]
          ? labels[cat] + ' recipes'
          : 'Recipes'
      }
    }
    if (emptyEl) {
      emptyEl.hidden = items.length > 0
    }
    for (var i = 0; i < items.length; i++) {
      listEl.appendChild(renderRecipeCard(items[i]))
    }
  }

  function setActive(cat) {
    var buttons = document.querySelectorAll('.category-filter')
    for (var i = 0; i < buttons.length; i++) {
      var b = buttons[i]
      var isOn = b.getAttribute('data-category') === cat
      b.classList.toggle('is-active', isOn)
      b.setAttribute('aria-pressed', isOn ? 'true' : 'false')
    }
  }

  function activate(cat) {
    if (!cat) return
    setActive(cat)
    render(cat)
  }

  function categoryFromHash() {
    var h = (window.location.hash || '').replace(/^#/, '').toLowerCase()
    if (h === 'non-veg') h = 'nonveg'
    var allowed = { all: 1, veg: 1, nonveg: 1, starters: 1, desserts: 1 }
    return allowed[h] ? h : null
  }

  document.querySelectorAll('.category-filter').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-category')
      if (!cat) return
      window.location.hash = cat
      activate(cat)
    })
  })

  window.addEventListener('hashchange', function () {
    activate(categoryFromHash() || 'all')
  })

  document.querySelectorAll('.category-count').forEach(function (el) {
    var cat = el.getAttribute('data-count-for')
    if (cat) el.textContent = String(countInCategory(cat))
  })

  var fromHash = categoryFromHash()
  activate(fromHash || 'all')
})()
