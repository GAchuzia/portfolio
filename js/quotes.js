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

  // A line is the quote, then optional parts after " | ": a URL the quote links to, and
  // "source: <who or where> <URL>", which shows in a box when you hover the quote.
  function parse(line) {
    var parts = line.split(' | ');
    var q = { text: '"' + parts[0].replace(/^"|"$/g, '') + '"' };
    parts.slice(1).forEach(function (part) {
      var source = part.match(/^source:\s*(.*\S)\s+(https?:\/\/\S+)$/);
      if (source) {
        q.sourceName = source[1];
        q.sourceUrl = source[2];
      } else if (/^https?:\/\//.test(part)) {
        q.link = part;
      }
    });
    return q;
  }

  function newTabLink(href, text) {
    var a = document.createElement('a');
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = text;
    return a;
  }

  function show(line) {
    var q = parse(line);
    el.textContent = '';

    var text = q.link ? newTabLink(q.link, q.text) : document.createElement('span');
    text.className = 'quote-text';
    text.textContent = q.text;
    el.appendChild(text);
    if (!q.sourceUrl) return;

    var box = document.createElement('span');
    box.className = 'quote-source';
    box.id = 'quote-source';
    box.setAttribute('role', 'tooltip');
    var site = new URL(q.sourceUrl).hostname.replace(/^(www|en)\./, '');
    box.appendChild(document.createTextNode(q.sourceName + ' · '));
    box.appendChild(newTabLink(q.sourceUrl, site + ' ↗'));
    el.appendChild(box);

    text.setAttribute('aria-describedby', box.id);
    if (!q.link) text.tabIndex = 0;
  }

  fetch('assets/quotes.txt')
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
