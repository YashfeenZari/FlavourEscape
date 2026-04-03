;(function () {
  try {
    var t =
      localStorage.getItem('flavourEscapeTheme') ||
      localStorage.getItem('recipeTourTheme') ||
      'dark'
    document.documentElement.setAttribute('data-theme', t)
    document.documentElement.style.colorScheme = t === 'light' ? 'light' : 'dark'
  } catch (e) {}
})()
