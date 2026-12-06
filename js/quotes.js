(function () {
  var el = document.getElementById('quote');
  if (!el) return;

  var STORAGE_KEY = 'portfolio_quote_state_v1';

  function readState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function writeState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage errors and continue gracefully.
    }
  }

  // Shows every quote once, in a shuffled order, before any quote repeats.
  function nextIndex(count, state) {
    if (!Array.isArray(state.bag) || !state.bag.length || state.count !== count) {
      state.bag = shuffledOrder(count, state.lastIndex);
      state.count = count;
    }
    return state.bag.shift();
  }

  function shuffledOrder(count, last) {
    var order = [];
    for (var i = 0; i < count; i++) order.push(i);
    for (var j = count - 1; j > 0; j--) {
      var k = Math.floor(Math.random() * (j + 1));
      var swap = order[j];
      order[j] = order[k];
      order[k] = swap;
    }
    // A new round never starts with the quote shown last.
    if (count > 1 && order[0] === last) order.push(order.shift());
    return order;
  }

  fetch('assets/quotes.txt')
    .then(function (r) {
      return r.ok ? r.text() : Promise.reject();
    })
    .then(function (text) {
      var lines = text.split('\n').map(function (line) {
        return line.trim();
      }).filter(Boolean);
      if (lines.length) {
        var state = readState();
        var idx;

        if (!state.hasSeenFirstQuote) {
          idx = 0;
          state.hasSeenFirstQuote = true;
        } else {
          idx = nextIndex(lines.length, state);
        }

        state.lastIndex = idx;
        writeState(state);
        var parts = lines[idx].split(' | ');
        var quote = '"' + parts[0].replace(/^"|"$/g, '') + '"';
        if (parts[1]) {
          var link = document.createElement('a');
          link.href = parts[1];
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.textContent = quote;
          el.appendChild(link);
        } else {
          el.textContent = quote;
        }
      }
    })
    .catch(function () {
      el.textContent = '';
    });
})();
