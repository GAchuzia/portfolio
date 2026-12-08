(function () {
  var picks = document.querySelectorAll('.game-pick');
  var panels = document.querySelectorAll('[data-game-panel]');

  // Shows the game whose button was pressed and hides the others. Each game keeps its state.
  picks.forEach(function (pick) {
    pick.addEventListener('click', function () {
      picks.forEach(function (other) {
        other.setAttribute('aria-pressed', String(other === pick));
      });
      panels.forEach(function (panel) {
        panel.hidden = panel.getAttribute('data-game-panel') !== pick.getAttribute('data-game');
      });
    });
  });
})();
