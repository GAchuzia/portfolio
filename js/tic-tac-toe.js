(function () {
  var boardEl = document.getElementById('ttt-board');
  var statusEl = document.getElementById('ttt-status');
  var againBtn = document.getElementById('ttt-again');
  if (!boardEl || !statusEl || !againBtn) return;

  var NAMES = ['top left', 'top middle', 'top right', 'middle left', 'center', 'middle right', 'bottom left', 'bottom middle', 'bottom right'];
  var LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  var board = [];
  var over = false;
  var thinking = false;

  var cells = NAMES.map(function (name, i) {
    var cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'ttt-cell';
    cell.addEventListener('click', function () { play(i); });
    boardEl.appendChild(cell);
    return cell;
  });

  function mark(i, player) {
    board[i] = player;
    cells[i].textContent = player;
    cells[i].className = 'ttt-cell ' + (player === 'X' ? 'ttt-x' : 'ttt-o');
    label(i);
  }

  function label(i) {
    var name = NAMES[i].charAt(0).toUpperCase() + NAMES[i].slice(1);
    cells[i].setAttribute('aria-label', name + ', ' + (board[i] || 'empty'));
  }

  function freeCells() {
    return board.map(function (player, i) { return player ? -1 : i; }).filter(function (i) { return i >= 0; });
  }

  function winningLine(player) {
    return LINES.filter(function (line) {
      return line.every(function (i) { return board[i] === player; });
    })[0];
  }

  // The free square that would give the player three in a row, or -1.
  function finishingMove(player) {
    for (var n = 0; n < LINES.length; n++) {
      var free = LINES[n].filter(function (i) { return !board[i]; });
      var taken = LINES[n].filter(function (i) { return board[i] === player; });
      if (free.length === 1 && taken.length === 2) return free[0];
    }
    return -1;
  }

  // Wins if it can, blocks if it must and likes the center. Otherwise it picks at random,
  // so a visitor who sets up two threats at once can beat it.
  function myMove() {
    var move = finishingMove('O');
    if (move < 0) move = finishingMove('X');
    if (move < 0 && !board[4]) move = 4;
    if (move < 0) {
      var free = freeCells();
      move = free[Math.floor(Math.random() * free.length)];
    }
    return move;
  }

  // Ends the game with a message, and lights up the winning row if there is one.
  function finish(message, line) {
    over = true;
    boardEl.classList.add('ttt-over');
    (line || []).forEach(function (i) { cells[i].classList.add('ttt-win'); });
    statusEl.textContent = message;
    againBtn.hidden = false;
  }

  function play(i) {
    if (over || thinking || board[i]) return;
    mark(i, 'X');
    var won = winningLine('X');
    if (won) return finish('You win! Rematch?', won);
    if (!freeCells().length) return finish('A draw. Good game.');

    thinking = true;
    setTimeout(function () {
      thinking = false;
      var move = myMove();
      mark(move, 'O');
      var lost = winningLine('O');
      if (lost) return finish('I win! Try again?', lost);
      if (!freeCells().length) return finish('A draw. Good game.');
      statusEl.textContent = 'I took the ' + NAMES[move] + '. Your move.';
    }, 400);
  }

  function reset() {
    board = ['', '', '', '', '', '', '', '', ''];
    over = false;
    boardEl.classList.remove('ttt-over');
    cells.forEach(function (cell, i) {
      cell.textContent = '';
      cell.className = 'ttt-cell';
      label(i);
    });
    statusEl.textContent = "You're X. Your move.";
    againBtn.hidden = true;
  }

  againBtn.addEventListener('click', function () {
    reset();
    cells[0].focus();
  });

  reset();
})();
