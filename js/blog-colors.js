(function () {
  var themes = ['light', 'dark'];
  var theme = 'light';
  try {
    var saved = localStorage.getItem('blog_theme_v1');
    if (themes.includes(saved)) theme = saved;
  } catch (e) {}
  document.documentElement.dataset.theme = theme;

  document.addEventListener('DOMContentLoaded', function () {
    var button = document.querySelector('.theme-toggle');
    function updateLabel() {
      var next = themes[(themes.indexOf(theme) + 1) % themes.length];
      var label = theme.charAt(0).toUpperCase() + theme.slice(1) + ' theme. Switch to ' + next + ' theme';
      button.setAttribute('aria-label', label);
    }
    updateLabel();
    var mark = button.querySelector('.theme-mark');
    function bounceNow() {
      if (!document.hidden && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        mark.classList.add('is-bouncing');
        setTimeout(function () { mark.classList.remove('is-bouncing'); }, 750);
      }
      setTimeout(bounceNow, 4000 + Math.random() * 1000);
    }
    setTimeout(bounceNow, 4000);
    button.addEventListener('click', function () {
      theme = themes[(themes.indexOf(theme) + 1) % themes.length];
      document.documentElement.dataset.theme = theme;
      try {
        localStorage.setItem('blog_theme_v1', theme);
      } catch (e) {}
      updateLabel();
    });
  });
})();
