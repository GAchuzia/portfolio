(function () {
  var nameEl = document.getElementById('word-name');
  var kindEl = document.getElementById('word-kind');
  var revealBtn = document.getElementById('word-reveal');
  var meaningEl = document.getElementById('word-meaning');
  var definitionEl = document.getElementById('word-definition');
  var sourceEl = document.getElementById('word-source');
  if (!nameEl || !kindEl || !revealBtn || !meaningEl || !definitionEl || !sourceEl) return;

  // Days since 1970 for the visitor's own date, so the word changes at their midnight.
  function today() {
    var now = new Date();
    return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000;
  }

  fetch('assets/words.txt?v=1')
    .then(function (r) {
      return r.ok ? r.text() : Promise.reject();
    })
    .then(function (text) {
      var lines = text.split('\n').filter(function (line) {
        return line.trim() && line.charAt(0) !== '#';
      });
      if (!lines.length) return;

      // Stepping by a prime larger than the list shows every word once before any repeats,
      // and keeps one day's word far from the next one's in the alphabet.
      var parts = lines[(today() * 7919) % lines.length].split(' | ');
      nameEl.textContent = parts[0];
      nameEl.style.setProperty('--letters', parts[0].length);
      kindEl.textContent = parts[1];
      definitionEl.textContent = parts.slice(2).join(' | ');
      sourceEl.href = 'https://en.wiktionary.org/wiki/' + encodeURIComponent(parts[0]);
      revealBtn.hidden = false;
    })
    .catch(function () {
      // Without the word list, the panel stays empty.
    });

  revealBtn.addEventListener('click', function () {
    revealBtn.hidden = true;
    meaningEl.hidden = false;
    meaningEl.focus();
  });
})();
