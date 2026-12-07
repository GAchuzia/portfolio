(function () {
  var quote = document.getElementById('quote');
  if (!quote || !window.shuffleColors) return;

  var CODE = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
  var keys = [];
  var words = [];

  // Five color changes a second for two seconds, under the three-flashes-a-second limit for
  // photosensitive visitors. People who ask for reduced motion get one shuffle instead.
  function flash() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.shuffleColors();
      return;
    }
    var changes = 0;
    var timer = setInterval(function () {
      window.shuffleColors();
      changes += 1;
      if (changes === 10) clearInterval(timer);
    }, 200);
  }

  // Wraps each word of the Konami quote ("Up", "Up", ... "A") so it can light up.
  function wrapWords() {
    var text = quote.querySelector('.quote-text') || quote;
    var parts = text.textContent.split(/\b(Up|Down|Left|Right|B|A)\b/);
    if (parts.length !== CODE.length * 2 + 1) return;
    text.textContent = '';
    parts.forEach(function (part, i) {
      if (i % 2 === 0) {
        text.appendChild(document.createTextNode(part));
        return;
      }
      var word = document.createElement('span');
      word.className = 'konami-word';
      word.textContent = part;
      text.appendChild(word);
      words.push(word);
    });
  }

  // How many keys of the code the visitor has typed so far.
  function progress() {
    for (var n = Math.min(keys.length, CODE.length); n > 0; n--) {
      if (keys.slice(-n).join() === CODE.slice(0, n).join()) return n;
    }
    return 0;
  }

  function light(count) {
    words.forEach(function (word, i) {
      word.classList.toggle('konami-lit', i < count);
    });
  }

  document.addEventListener('keydown', function (e) {
    if (quote.textContent.indexOf('Up, Up, Down, Down') === -1) return;

    // The quote can change while the page is open, so wrap the words again if they were replaced.
    if (!words.length || !words[0].isConnected) {
      words = [];
      wrapWords();
    }

    keys.push(e.key.toLowerCase());
    if (keys.length > CODE.length) keys.shift();

    var typed = progress();
    light(typed);

    if (typed === CODE.length) {
      keys = [];
      flash();
      setTimeout(function () { light(0); }, 2000);
    }
  });
})();
