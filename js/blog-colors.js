(function () {
  var button = document.querySelector('.blog-shuffle');
  if (!button) return;

  var STORAGE_KEY = 'portfolio_visited_v1';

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

  var sections = Array.prototype.slice.call(document.querySelectorAll('[data-section]'));

  // Two sections touch when an edge of one is a grid line away from an edge of the other.
  function touch(a, b) {
    var line = 10;
    var sideBySide = a.top < b.bottom && b.top < a.bottom;
    var stacked = a.left < b.right && b.left < a.right;
    return (stacked && (Math.abs(a.bottom - b.top) <= line || Math.abs(b.bottom - a.top) <= line)) ||
      (sideBySide && (Math.abs(a.right - b.left) <= line || Math.abs(b.right - a.left) <= line));
  }

  // Picks a pair for each section, avoiding the backgrounds of sections already picked that touch it.
  // Starts over in the rare case a section has no pair left.
  function pick(rects) {
    var choice = [];
    for (var i = 0; i < sections.length; i++) {
      var options = PAIRS.filter(function (pair) {
        if (sections[i].classList.contains('article') && READING.indexOf(pair[0]) === -1) return false;
        return choice.every(function (other, j) {
          return other[0] !== pair[0] || !touch(rects[i], rects[j]);
        });
      });
      if (!options.length) return null;
      choice.push(options[Math.floor(Math.random() * options.length)]);
    }
    return choice;
  }

  function shuffle() {
    var rects = sections.map(function (section) { return section.getBoundingClientRect(); });
    var choice = null;
    while (!choice) choice = pick(rects);

    sections.forEach(function (section, i) {
      section.style.setProperty('--bg', 'var(--' + choice[i][0] + ')');
      section.style.setProperty('--fg', 'var(--' + choice[i][1] + ')');
      section.style.setProperty('--accent', 'var(--' + choice[i][2] + ')');
    });
  }

  // As on the home page, first-time visitors see the default colors and every visit after that starts with new ones.
  try {
    if (localStorage.getItem(STORAGE_KEY)) shuffle();
    else localStorage.setItem(STORAGE_KEY, '1');
  } catch (e) {
    // Without storage, every visit keeps the default colors.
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

  // On a post, Blog is a link to the blog page, which opens in new colors.
  if (button.tagName === 'BUTTON') button.addEventListener('click', shuffle);
})();
