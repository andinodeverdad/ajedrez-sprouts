'use strict';

globalThis.Chess = (() => {
  const files = 'abcdefgh';
  const names = { p: 'pawn', r: 'rook', b: 'bishop', n: 'knight', q: 'queen', k: 'king' };
  const glyphs = { p: '♟', r: '♜', b: '♝', n: '♞', q: '♛', k: '♚' };
  const types = ['q', 'r', 'b', 'n'];
  const coords = Array.from({ length: 64 }, (_, i) => files[i % 8] + (8 - Math.floor(i / 8)));
  const opposite = color => color === 'w' ? 'b' : 'w';
  const x = square => files.indexOf(square[0]);
  const y = square => Number(square[1]);
  const boardFrom = entries => Object.fromEntries(entries.split(/\s+/).filter(Boolean)
    .map(entry => [entry.slice(2), entry.slice(0, 2)]));

  function clearLine(board, from, to) {
    const stepX = Math.sign(x(to) - x(from));
    const stepY = Math.sign(y(to) - y(from));
    let col = x(from) + stepX;
    let row = y(from) + stepY;
    while (col !== x(to) || row !== y(to)) {
      if (board[files[col] + row]) return false;
      col += stepX;
      row += stepY;
    }
    return true;
  }

  function attacks(board, from, to) {
    if (from === to || !board[from]) return false;
    const [color, piece] = board[from];
    const dx = Math.abs(x(to) - x(from));
    const dy = Math.abs(y(to) - y(from));
    const diagonal = dx === dy;
    const straight = dx === 0 || dy === 0;
    switch (piece) {
      case 'p': return dx === 1 && y(to) - y(from) === (color === 'w' ? 1 : -1);
      case 'n': return dx * dy === 2;
      case 'k': return Math.max(dx, dy) === 1;
      case 'r': return straight && clearLine(board, from, to);
      case 'b': return diagonal && clearLine(board, from, to);
      case 'q': return (diagonal || straight) && clearLine(board, from, to);
      default: return false;
    }
  }

  function attacked(board, to, color) {
    return Object.keys(board).some(from => board[from][0] === color && attacks(board, from, to));
  }

  function kingSquare(board, color) {
    return Object.keys(board).find(square => board[square] === color + 'k');
  }

  function inCheck(board, color) {
    const king = kingSquare(board, color);
    return Boolean(king && attacked(board, king, opposite(color)));
  }

  function canMove(board, from, to) {
    const piece = board[from];
    const target = board[to];
    if (!piece || from === to || target?.[0] === piece[0] || target?.[1] === 'k') return false;
    if (piece[1] !== 'p') return attacks(board, from, to);
    if (target) return attacks(board, from, to);
    if (x(from) !== x(to)) return false;
    const direction = piece[0] === 'w' ? 1 : -1;
    if (y(to) - y(from) === direction) return true;
    const home = piece[0] === 'w' ? 2 : 7;
    return y(from) === home && y(to) - y(from) === 2 * direction
      && !board[from[0] + (home + direction)];
  }

  function moveOn(board, { from, to, promotion }) {
    const next = { ...board };
    next[to] = promotion ? board[from][0] + promotion : board[from];
    delete next[from];
    return next;
  }

  function legalMoves(board, color, onlyFrom) {
    const result = [];
    const pieces = onlyFrom ? [onlyFrom] : Object.keys(board);
    for (const from of pieces) {
      if (board[from]?.[0] !== color) continue;
      for (const to of coords) {
        if (!canMove(board, from, to)) continue;
        const promotes = board[from][1] === 'p' && y(to) === (color === 'w' ? 8 : 1);
        const move = { from, to, captured: board[to] };
        if (!inCheck(moveOn(board, move), color)) {
          for (const promotion of (promotes ? types : [null])) result.push({ ...move, promotion });
        }
      }
    }
    return result;
  }

  function mate(board, color) {
    return inCheck(board, color) && legalMoves(board, color).length === 0;
  }

  function raceMoves(board, color) {
    return legalMoves(board, color).filter(move => !move.promotion || move.promotion === 'q');
  }

  function raceStatus(board, turn, lastMove) {
    if (lastMove?.promotion) return opposite(turn);
    if (!raceMoves(board, turn).length) return opposite(turn);
    return null;
  }

  function raceScore(board) {
    return Object.entries(board).reduce((score, [square, piece]) => {
      const progress = piece[0] === 'b' ? 7 - y(square) : y(square) - 2;
      return score + (piece[0] === 'b' ? 1 : -1) * (8 + progress * progress * 0.28);
    }, 0);
  }

  function raceSearch(board, turn, lastMove, depth) {
    const winner = raceStatus(board, turn, lastMove);
    if (winner) return (winner === 'b' ? 1 : -1) * (1000 + depth);
    if (!depth) return raceScore(board);
    const scores = raceMoves(board, turn).map(move => raceSearch(moveOn(board, move), opposite(turn), move, depth - 1));
    return turn === 'b' ? Math.max(...scores) : Math.min(...scores);
  }

  function raceBot(board) {
    const candidates = raceMoves(board, 'b');
    let bestScore = -Infinity;
    let bestMove = null;
    for (const move of candidates) {
      const score = raceSearch(moveOn(board, move), 'w', move, 2);
      if (score > bestScore) {
        bestMove = move;
        bestScore = score;
      }
    }
    return bestMove;
  }

  function raceHint(board) {
    const lost = new Set();
    function winningMove(position) {
      const key = JSON.stringify(Object.entries(position).sort());
      if (lost.has(key)) return null;
      const moves = raceMoves(position, 'w');
      for (const move of moves) {
        const afterWhite = moveOn(position, move);
        if (raceStatus(afterWhite, 'b', move) === 'w') return move;
        const reply = raceBot(afterWhite);
        const afterBlack = moveOn(afterWhite, reply);
        if (!raceStatus(afterBlack, 'w', reply) && winningMove(afterBlack)) return move;
      }
      lost.add(key);
      return null;
    }
    return winningMove(board) || raceMoves(board, 'w')[0];
  }

  return { coords, files, names, glyphs, types, y, boardFrom, canMove, moveOn, legalMoves, attacks,
    attacked, kingSquare, inCheck, mate, raceMoves, raceStatus, raceBot, raceHint };
})();
