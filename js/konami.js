(function () {
  var quote = document.getElementById('quote');
  if (!quote || !window.shuffleColors) return;

  var CODE = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
  var keys = [];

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

  document.addEventListener('keydown', function (e) {
    if (quote.textContent.indexOf('Up, Up, Down, Down') === -1) return;

    keys.push(e.key.toLowerCase());
    if (keys.length > CODE.length) keys.shift();

    if (keys.join() === CODE.join()) {
      keys = [];
      flash();
    }
  });
})();
