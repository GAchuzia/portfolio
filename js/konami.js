(function () {
  var quote = document.getElementById('quote');
  if (!quote || !window.shuffleColors) return;

  var CODE = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
  var keys = [];

  document.addEventListener('keydown', function (e) {
    if (quote.textContent.indexOf('Up, Up, Down, Down') === -1) return;

    keys.push(e.key.toLowerCase());
    if (keys.length > CODE.length) keys.shift();

    if (keys.join() === CODE.join()) {
      keys = [];
      window.shuffleColors();
    }
  });
})();
