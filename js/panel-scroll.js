(function () {
  document.querySelectorAll('.panel-scroll').forEach(function (panel) {
    var cue = panel.nextElementSibling;
    function updateCue() {
      cue.style.visibility = panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 2 ? 'hidden' : 'visible';
    }
    panel.addEventListener('scroll', updateCue);
    new ResizeObserver(updateCue).observe(panel);
    document.fonts.ready.then(updateCue);
  });
})();
