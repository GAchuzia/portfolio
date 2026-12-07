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

  function show(line) {
    var parts = line.split(' | ');
    var quote = '"' + parts[0].replace(/^"|"$/g, '') + '"';
    el.textContent = '';
    if (/^https?:\/\//.test(parts[1] || '')) {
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

  fetch('assets/quotes.txt?v=12')
    .then(function (r) {
      return r.ok ? r.text() : Promise.reject();
    })
    .then(function (text) {
      var lines = text.split('\n').map(function (line) {
        return line.trim();
      }).filter(Boolean);
      if (!lines.length) return;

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
      show(lines[idx]);

      // Clicking the name shows the next quote along with the new colors.
      window.nextQuote = function () {
        state.lastIndex = nextIndex(lines.length, state);
        writeState(state);
        show(lines[state.lastIndex]);
      };
    })
    .catch(function () {
      el.textContent = '';
    });
})();
