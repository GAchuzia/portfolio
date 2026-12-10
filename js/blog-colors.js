(function () {
  var button = document.querySelector('.blog-shuffle');
  if (!button) return;

  var STORAGE_KEY = 'blog_colors_v1';

  // The home page's background, text and hover colors (js/colors.js). Every pair has at least 4.5:1 text contrast.
  var PAIRS = [
    ['yellow', 'black', 'blue'],
    ['red', 'white', 'yellow'],
    ['blue', 'white', 'yellow'],
    ['blue', 'yellow', 'white'],
    ['black', 'yellow', 'white'],
    ['black', 'white', 'yellow'],
    ['white', 'black', 'red'],
    ['white', 'red', 'black'],
    ['white', 'blue', 'red']
  ];

  // Long text is hard to read on red or blue, so a post's body only gets one of these backgrounds.
  var READING = ['white', 'yellow', 'black'];

  // Every section on the blog's pages, by its last class. The blog page has the first four, and a post has the rest.
  var SECTIONS = ['blog-home', 'blog-shuffle', 'page-head', 'post-list', 'article', 'post-prev', 'all-posts', 'post-next'];

  // Sections that touch on desktop or on mobile.
  var NEIGHBORS = [
    ['blog-home', 'blog-shuffle'], ['blog-home', 'page-head'], ['blog-shuffle', 'page-head'],
    ['page-head', 'post-list'], ['page-head', 'article'],
    ['article', 'post-prev'], ['article', 'all-posts'], ['article', 'post-next'],
    ['post-prev', 'all-posts'], ['all-posts', 'post-next'], ['post-prev', 'post-next']
  ];

  function touch(a, b) {
    return NEIGHBORS.some(function (n) {
      return (n[0] === a && n[1] === b) || (n[0] === b && n[1] === a);
    });
  }

  // Picks a pair for every section, avoiding the backgrounds of sections already picked that touch it.
  // Starts over in the rare case a section has no pair left.
  function pick() {
    var colors = {};
    for (var i = 0; i < SECTIONS.length; i++) {
      var name = SECTIONS[i];
      var options = PAIRS.filter(function (pair) {
        if (name === 'article' && READING.indexOf(pair[0]) === -1) return false;
        return Object.keys(colors).every(function (other) {
          return colors[other][0] !== pair[0] || !touch(name, other);
        });
      });
      if (!options.length) return null;
      colors[name] = options[Math.floor(Math.random() * options.length)];
    }
    return colors;
  }

  function apply(colors) {
    document.querySelectorAll('[data-section]').forEach(function (section) {
      var pair = colors[section.classList[section.classList.length - 1]];
      if (!pair) return;
      section.style.setProperty('--bg', 'var(--' + pair[0] + ')');
      section.style.setProperty('--fg', 'var(--' + pair[1] + ')');
      section.style.setProperty('--accent', 'var(--' + pair[2] + ')');
    });
  }

  function shuffle() {
    var colors = null;
    while (!colors) colors = pick();
    apply(colors);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(colors));
    } catch (e) {
      // Without storage, the new colors last until the next page.
    }
  }

  // The colors stay the same from page to page, and only change when Blog is clicked. Until then, they're the defaults.
  try {
    var saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved) apply(saved);
  } catch (e) {
    // Without storage, every page keeps the default colors.
  }

  // Every 4 to 5 seconds the word Blog bounces, letter by letter.
  var letters = button.querySelectorAll('.name-letter');
  letters.forEach(function (letter, i) {
    letter.style.setProperty('--i', i);
  });

  function bounceNow() {
    if (!document.hidden && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      button.classList.add('name-wave');
      setTimeout(function () { button.classList.remove('name-wave'); }, 1500);
    }
    setTimeout(bounceNow, 4000 + Math.random() * 1000);
  }
  setTimeout(bounceNow, 4000);

  // On the blog page, Blog shuffles the colors. On a post, it also opens the blog page, which loads the new colors.
  button.addEventListener('click', shuffle);
})();
