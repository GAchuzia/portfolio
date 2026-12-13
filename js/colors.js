(function () {
  var button = document.querySelector('.name-shuffle');
  if (!button) return;

  var STORAGE_KEY = 'portfolio_visited_v1';

  // Background, text and hover colors. Every pair has at least 4.5:1 text contrast.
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

  var SECTIONS = ['.hero', '.about', '.projects', '.experience', '.blog', '.resume', '.social-icons', '.footer', '.fun-panel'].map(function (selector) {
    return document.querySelector(selector);
  });

  // Sections that touch on desktop or on mobile, by index in SECTIONS.
  var NEIGHBORS = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [1, 4], [2, 3], [2, 7], [2, 8], [3, 4], [3, 5], [3, 6], [3, 7], [3, 8], [4, 5], [5, 6], [6, 7], [7, 8]];

  // The pi game's correct and wrong digit colors for each background the game panel can have,
  // all at least 4.5:1. A wrong digit can't read as red on red, so the panel is never red.
  var FUN_PANEL = 8;
  var PI_COLORS = {
    black: ['#52e38a', '#ff7070'],
    blue: ['#9ff5c1', '#ffb3b3'],
    white: ['#0b5d28', '#a50e1f'],
    yellow: ['#0b5d28', '#7f0a17']
  };

  // Tic-tac-toe's empty squares, X's, O's and winning row each get one of these colors, with a letter
  // color of at least 4.5:1. Black is left out so no square blends into the board's black lines.
  var BOARD_INK = { white: 'black', red: 'white', blue: 'white', yellow: 'black' };

  function shuffleBoard() {
    var colors = Object.keys(BOARD_INK);
    for (var i = colors.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var swap = colors[i];
      colors[i] = colors[j];
      colors[j] = swap;
    }
    ['empty', 'x', 'o', 'win'].forEach(function (role, i) {
      SECTIONS[FUN_PANEL].style.setProperty('--ttt-' + role, 'var(--' + colors[i] + ')');
      SECTIONS[FUN_PANEL].style.setProperty('--ttt-' + role + '-ink', 'var(--' + BOARD_INK[colors[i]] + ')');
    });
  }

  // The titles under the name. Each shuffle shows three different ones, kept to 34 characters
  // so the line never wraps on a phone.
  var TITLES = [
    'ENGINEER', 'DESIGNER', 'HACKER', 'DEVELOPER', 'BUILDER', 'TINKERER', 'DEBUGGER', 'SYSTEMS NERD',
    'NEOVIM USER', 'WRITER', 'BOOKWORM', 'VOLLEYBALLER', 'JOKESTER', 'PI RECITER', 'MATHLETE'
  ];
  var MAX_TAGLINE = 34;
  var tagline = document.querySelector('.hero .tagline');

  function shuffleTitles() {
    if (!tagline) return;
    var current = tagline.textContent;
    var next = current;
    while (next === current || next.length > MAX_TAGLINE) {
      var pool = TITLES.slice();
      var picked = [];
      for (var i = 0; i < 3; i++) picked.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
      next = picked.join(' \u00b7 ');
    }
    tagline.textContent = next;
  }

  function apply(choice) {
    SECTIONS.forEach(function (section, i) {
      var pair = PAIRS[choice[i]];
      section.style.setProperty('--bg', 'var(--' + pair[0] + ')');
      section.style.setProperty('--fg', 'var(--' + pair[1] + ')');
      section.style.setProperty('--accent', 'var(--' + pair[2] + ')');
      if (i === FUN_PANEL) {
        section.style.setProperty('--pi-correct', PI_COLORS[pair[0]][0]);
        section.style.setProperty('--pi-wrong', PI_COLORS[pair[0]][1]);
      }
    });
  }

  // Picks a pair for each section, avoiding the backgrounds of sections already picked next to it.
  // Starts over in the rare case a section has no pair left.
  function pick() {
    var choice = [];
    for (var i = 0; i < SECTIONS.length; i++) {
      var options = PAIRS.map(function (pair, p) { return p; }).filter(function (p) {
        if (i === FUN_PANEL && !PI_COLORS[PAIRS[p][0]]) return false;
        return NEIGHBORS.every(function (n) {
          var other = n[0] === i ? n[1] : n[1] === i ? n[0] : -1;
          return other === -1 || choice[other] === undefined || PAIRS[choice[other]][0] !== PAIRS[p][0];
        });
      });
      if (!options.length) return null;
      choice.push(options[Math.floor(Math.random() * options.length)]);
    }
    return choice;
  }

  function shuffle() {
    var choice = null;
    while (!choice) choice = pick();

    apply(choice);
    shuffleBoard();
    shuffleTitles();
  }

  // First-time visitors see the default colors, and every visit after that starts with new ones.
  try {
    if (localStorage.getItem(STORAGE_KEY)) shuffle();
    else localStorage.setItem(STORAGE_KEY, '1');
  } catch (e) {
    // Without storage, every visit keeps the default colors.
  }

  // Every 4 to 5 seconds the name bounces, letter by letter.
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

  button.addEventListener('click', function () {
    shuffle();
    if (window.nextQuote) window.nextQuote();
  });
  window.shuffleColors = shuffle;
})();
