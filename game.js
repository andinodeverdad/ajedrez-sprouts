'use strict';

(() => {
  const $ = id => document.getElementById(id);
  const make = (tag, cls, label) => {
    const element = document.createElement(tag);
    if (cls) element.className = cls;
    if (label) element.textContent = label;
    if (tag === 'button') element.type = 'button';
    return element;
  };
  const decorative = (cls, label) => {
    const element = make('span', cls, label);
    element.setAttribute('aria-hidden', 'true');
    return element;
  };

  const storageKey = 'chess-sprouts-v1';
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(storageKey) || '{}') || {};
  } catch {}
  const earned = new Set(Array.isArray(saved.earned) ? saved.earned : []);
  let sounds = saved.sounds === true;
  let audio;
  let reading;
  let spokenFeedback = [];
  let pendingPromotion = [];
  let timer;
  const memories = new Map();
  let levelIndex = 0;
  let questIndex = 0;
  let roundIndex = 0;
  let board;
  let targets;
  let currentPiece;
  let selected;
  let focusSquare;
  let hints;
  let result;
  let turn;
  let turnsRemaining;
  let lastMove;
  const level = () => Trails[levelIndex];
  const quest = () => level().quests[questIndex];
  const round = () => quest().rounds[roundIndex];
  const roundKey = (game, index) => game.id + '-' + index;
  const done = game => game.rounds.every((_, i) => earned.has(roundKey(game, i)));

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ earned: [...earned], sounds, levelIndex, questIndex, roundIndex }));
    } catch {}
  }

  function soundEffect(won) {
    if (!sounds) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    try {
      audio ||= new Audio();
      if (audio.state === 'suspended') void audio.resume().catch(() => {});
      const notes = won ? [523, 659, 784] : [391];
      const now = audio.currentTime;
      notes.forEach((frequency, i) => {
        const note = audio.createOscillator();
        const volume = audio.createGain();
        const start = now + i * .075;
        note.type = 'sine';
        note.frequency.value = frequency;
        volume.gain.setValueAtTime(.0001, start);
        volume.gain.exponentialRampToValueAtTime(.085, start + .018);
        volume.gain.exponentialRampToValueAtTime(.0001, start + .17);
        note.connect(volume).connect(audio.destination);
        note.start(start);
        note.stop(start + .18);
      });
    } catch {}
  }

  const clips = window.NarrationClips;
  const narratedRounds = new Set(clips?.rounds);
  const canPlayRecording = typeof Audio === 'function' && Boolean(document.createElement('audio').canPlayType('audio/mpeg'));
  const canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  const listenLabel = () => { $('read-aloud').lastChild.textContent = reading ? 'Stop reading' : 'Read aloud'; };

  function stopReading() {
    if (!reading) return;
    const { player, speech } = reading;
    reading = undefined;
    if (player) {
      player.onended = player.onerror = null;
      player.pause();
    }
    if (speech) speechSynthesis.cancel();
    listenLabel();
  }

  function readRound() {
    const track = roundKey(quest(), roundIndex);
    const lines = [{ text: round().goal + ' ' + quest().rule, clip: narratedRounds.has(track) ? track : null }];
    for (const text of spokenFeedback) lines.push({ text, clip: clips?.feedback?.[text] });

    const player = canPlayRecording ? new Audio() : null;
    const narration = { player, speech: null };
    reading = narration;
    listenLabel();

    function speak(text, advance) {
      if (!canSpeak) {
        advance();
        return;
      }
      const speech = new SpeechSynthesisUtterance(text);
      speech.lang = 'en-US';
      speech.rate = .89;
      speech.pitch = 1.17;
      narration.speech = speech;
      speech.onend = speech.onerror = () => {
        if (reading !== narration || narration.speech !== speech) return;
        narration.speech = null;
        advance();
      };
      speechSynthesis.speak(speech);
    }

    function playLine(index) {
      if (reading !== narration) return;
      const line = lines[index];
      if (!line) {
        reading = undefined;
        listenLabel();
        return;
      }

      const advance = () => playLine(index + 1);
      if (!player || !line.clip) {
        speak(line.text, advance);
        return;
      }

      let settled = false;
      function settle(next) {
        if (settled || reading !== narration) return;
        settled = true;
        player.onended = player.onerror = null;
        next();
      }
      player.onended = () => settle(advance);
      const onPlaybackError = () => settle(() => speak(line.text, advance));
      player.onerror = onPlaybackError;
      player.src = 'assets/voice/' + line.clip + '.mp3';
      player.play().catch(onPlaybackError);
    }

    playLine(0);
  }

  function status(title, detail = '', tone = '') {
    spokenFeedback = title ? [title, detail].filter(Boolean) : [];
    const box = $('status');
    box.replaceChildren();
    box.hidden = !title;
    box.className = 'status' + (tone ? ' ' + tone : '');
    if (title) box.append(make('strong', '', title));
    if (detail) box.append(document.createTextNode(' ' + detail));
  }

  function controlState() {
    $('hint').disabled = Boolean(result || turn === 'b');
    $('advance').hidden = result !== 'win';
    const next = $('next');
    if (roundIndex < quest().rounds.length - 1) next.textContent = 'Next round';
    else if (questIndex < level().quests.length - 1) next.textContent = 'Next quest';
    else if (levelIndex < Trails.length - 1) next.textContent = 'Next level';
    else next.textContent = 'Play again';
  }

  function drawLevels() {
    const nav = $('levels');
    nav.replaceChildren(...Trails.map((item, index) => {
      const button = make('button', 'level');
      button.dataset.level = index;
      if (levelIndex === index) button.setAttribute('aria-current', 'true');
      const label = 'Level ' + (index + 1);
      const badge = make('span', 'level-number', label);
      button.setAttribute('aria-label', label + ', ' + item.name);
      const copy = make('span', 'level-copy');
      copy.append(make('span', 'level-name', item.name), make('span', 'level-desc', item.description));
      button.append(badge, copy);
      return button;
    }));
  }

  function drawQuests() {
    const section = $('quests');
    const collection = level().quests;
    $('quest-progress').textContent = collection.filter(done).length + ' / ' + collection.length + ' complete';
    section.replaceChildren(...collection.map((item, index) => {
      const button = make('button', 'quest');
      button.dataset.quest = index;
      if (questIndex === index) button.setAttribute('aria-current', 'true');
      const copy = make('span', 'quest-copy');
      copy.append(make('span', 'quest-name', item.name), make('span', 'quest-skill', item.skill));
      button.append(decorative('tile-icon chess ' + item.theme, Chess.glyphs[item.piece]), copy);
      if (done(item)) {
        button.append(decorative('quest-check', '✓'));
        button.setAttribute('aria-label', item.name + ', completed');
      }
      return button;
    }));
  }

  function drawRounds() {
    const container = $('rounds');
    container.replaceChildren(make('span', 'round-label', 'Round'));
    quest().rounds.forEach((_, i) => {
      const cleared = earned.has(roundKey(quest(), i));
      const name = 'Round ' + (i + 1) + (cleared ? ', star earned' : '');
      const button = make('button', 'round', cleared ? undefined : String(i + 1));
      button.dataset.round = i;
      button.setAttribute('aria-label', name);
      if (cleared) {
        button.classList.add('done');
        button.append(decorative('star-shape'));
      }
      if (i === roundIndex) {
        button.classList.add('current');
        button.setAttribute('aria-current', 'step');
      }
      container.append(button);
    });
  }

  function drawBoard(restoreFocus = false) {
    const container = $('board');
    const stars = quest().kind === 'trail';
    const legal = new Set(!result && turn === 'w' && selected && (levelIndex === 0 || hints)
      ? Chess.legalMoves(board, 'w', selected).map(move => move.to) : []);
    const check = new Set(['w', 'b'].filter(color => Chess.inCheck(board, color)).map(color => Chess.kingSquare(board, color)));
    const focus = restoreFocus || container.contains(document.activeElement);
    const nodes = Chess.coords.map((square, i) => {
      const token = board[square];
      const target = targets.has(square);
      const button = make('button', 'square');
      button.dataset.square = square;
      button.tabIndex = square === focusSquare ? 0 : -1;
      const description = [square];
      if ((i + Math.floor(i / 8)) % 2) button.classList.add('dark');
      if (token) {
        const white = token[0] === 'w';
        button.classList.add('occupied');
        button.append(decorative('piece chess ' + (white ? 'white' : 'black'), Chess.glyphs[token[1]]));
        description.push((white ? 'white ' : 'dark ') + Chess.names[token[1]]);
      }
      if (lastMove?.to === square) button.classList.add('last-move');
      if (legal.has(square)) {
        if (!target || !stars) button.append(decorative(token ? 'capture-dot' : 'move-dot'));
        description.push('legal move');
      }
      if (selected === square) {
        button.classList.add('selected');
        description.push('selected');
      }
      if (target) {
        if (stars) {
          const marker = decorative('star-token');
          marker.append(decorative('star-shape'));
          button.append(marker);
        } else {
          button.classList.add('aim');
        }
        description.push(stars ? 'star' : 'marked target');
      }
      if (check.has(square)) {
        button.classList.add('checked');
        description.push('in check');
      }
      if (hints?.to === square) {
        button.classList.add('hint-square');
        description.push('suggested move');
      }
      button.setAttribute('aria-label', description.join(', '));
      return button;
    });
    container.replaceChildren(...nodes);
    if (focus) container.querySelector('[data-square="' + focusSquare + '"]').focus({ preventScroll: true });
  }

  function firstRound(game) {
    const index = game.rounds.findIndex((_, i) => !earned.has(roundKey(game, i)));
    return index === -1 ? 0 : index;
  }

  function start({ focusTarget } = {}) {
    clearTimeout(timer);
    stopReading();
    pendingPromotion = [];
    if ($('promotion').open) $('promotion').close();
    board = Chess.boardFrom(round().board);
    targets = new Set(round().targets || (round().target && ['guard', 'capture'].includes(quest().kind) ? [round().target] : []));
    currentPiece = round().start;
    selected = quest().kind === 'trail' ? currentPiece : null;
    focusSquare = currentPiece;
    hints = null;
    result = null;
    turn = 'w';
    turnsRemaining = quest().turns ?? 1;
    lastMove = null;
    memories.set(levelIndex, { questIndex, roundIndex });
    const game = quest();
    $('game-title').textContent = game.name;
    $('game-icon').className = 'tile-icon chess ' + game.theme;
    $('game-icon').textContent = Chess.glyphs[game.piece];
    $('mission-goal').textContent = round().goal;
    $('game-rule').textContent = game.rule;
    status('');
    drawLevels();
    drawQuests();
    drawRounds();
    drawBoard();
    controlState();
    save();
    const target = focusTarget && document.querySelector(focusTarget);
    if (target) {
      target.focus({ preventScroll: true });
      if (target.id === 'game-title') target.scrollIntoView({ block: 'nearest' });
    }
  }

  function finish(won, detail) {
    result = won ? 'win' : 'loss';
    hints = null;
    selected = null;
    if (won) {
      const key = roundKey(quest(), roundIndex);
      const newStar = !earned.has(key);
      earned.add(key);
      $('stars').textContent = earned.size;
      status(newStar ? 'You earned a star!' : 'Nice work!', detail, 'good');
      save();
      drawQuests();
      drawRounds();
      soundEffect(true);
    } else {
      status('The dark pawns won this round.', 'Try again and look for a different path.', 'try');
    }
    drawBoard();
    controlState();
  }

  function raceStep(move) {
    board = Chess.moveOn(board, move);
    lastMove = move;
    selected = null;
    turn = turn === 'w' ? 'b' : 'w';
    const winner = Chess.raceStatus(board, turn, move);
    if (winner) {
      finish(winner === 'w', move.promotion ? 'Your pawn made it to the far edge.' : 'The dark pawns have no moves left.');
      return;
    }
    if (turn === 'b') {
      status('Dark pawns are moving…');
      timer = setTimeout(() => raceStep(Chess.raceBot(board)), 350);
    } else {
      status('Your turn.', 'The dark pawn moved to ' + move.to + '.');
    }
    controlState();
    drawBoard();
  }

  function playReply(move, reply) {
    turnsRemaining--;
    selected = null;
    lastMove = move;
    turn = 'b';
    status('Dark pieces are moving…');
    controlState();
    drawBoard();
    timer = setTimeout(() => {
      board = Chess.moveOn(board, reply);
      lastMove = reply;
      turn = 'w';
      status('Your turn.', 'Find the finishing move.');
      controlState();
      drawBoard();
    }, 350);
  }

  function applyMove(move) {
    $('promotion').close();
    pendingPromotion = [];
    hints = null;
    focusSquare = move.to;
    const game = quest();
    const task = round();
    if (game.kind === 'race') {
      soundEffect(false);
      raceStep(move);
      return;
    }
    if (game.kind === 'trail') {
      const next = Chess.moveOn(board, move);
      const remaining = new Set(targets);
      const collected = remaining.delete(move.to);
      if (!QuestRules.trailRoute(next, move.to, remaining)) {
        status('Try a different path.', 'You still need to reach every star.', 'try');
        drawBoard();
        return;
      }
      board = next;
      targets = remaining;
      currentPiece = move.to;
      selected = move.to;
      if (!targets.size) {
        finish(true, 'You collected every star on the board.');
        return;
      }
      if (collected) {
        soundEffect(false);
        status('Star collected!', 'Can you reach the next one?', 'good');
      } else {
        status('Keep going.', 'Find a path to the star.');
      }
      drawBoard(true);
      return;
    }
    const plan = QuestRules.plan(game, task, board, move, turnsRemaining);
    if (plan) {
      board = Chess.moveOn(board, move);
      if (plan.reply) playReply(move, plan.reply);
      else finish(true, task.success);
      return;
    }
    const feedback = {
      safe: move.captured ? 'A dark piece could capture back there.' : 'Find a square where you can safely capture a piece.',
      guard: 'After the move, your piece needs to be able to reach the marked square.',
      escape: task.mustCapture ? 'Use the piece named in the mission to capture the attacker.' : 'Try using the piece named in the mission.',
      fork: 'Try to attack both marked pieces from the same square.',
      pin: 'Line up your piece, the marked piece, and its king.',
      skewer: 'Give check along a line that continues to the other marked piece.',
      discover: 'Move the named piece so a teammate can give the check.',
      breakthrough: 'Look for a path to promote safely within the moves you have left.',
      stalemate: 'Cover every escape square while keeping the dark king out of check.',
      mate: 'The dark king can still get to safety, or it’s out of check.',
      promote: task.check ? 'Try a new piece that attacks the dark king right away.' : 'Move your pawn to the far edge.',
    };
    const note = turnsRemaining > 1 && game.kind === 'mate'
      ? 'The dark king can escape your plan. Look for a stronger first move.'
      : feedback[game.kind];
    status('Try another move.', note || 'Look for a piece to capture.', 'try');
    drawBoard(true);
  }

  function choosePromotion(moves) {
    pendingPromotion = moves;
    $('promotion-choices').replaceChildren(...moves.map(move => {
      const name = Chess.names[move.promotion];
      const button = make('button', 'promotion-choice');
      button.dataset.promotion = move.promotion;
      button.append(decorative('chess', Chess.glyphs[move.promotion]), document.createTextNode(name));
      return button;
    }));
    $('promotion').showModal();
  }

  function pickSquare(square) {
    focusSquare = square;
    if (result || turn === 'b') {
      drawBoard(true);
      return;
    }
    const here = board[square];
    if (here?.[0] === 'w') {
      if (quest().kind === 'trail' && square !== currentPiece) {
        status('Move the ' + Chess.names[board[currentPiece][1]] + '.', 'The pawn is in the way.', 'try');
      } else {
        selected = square;
        hints = null;
        status('');
      }
      drawBoard(true);
      return;
    }
    if (!selected) {
      status('Pick a white piece first.', '', 'try');
      drawBoard(true);
      return;
    }
    const moves = Chess.legalMoves(board, 'w', selected).filter(move => move.to === square);
    if (!moves.length) {
      const unsafe = Chess.canMove(board, selected, square);
      status(unsafe ? 'Keep your king safe.' : 'That piece can’t go there.',
        unsafe ? 'Try a move that leaves your king out of check.' : 'Check how the piece moves, then try again.', 'try');
      drawBoard(true);
    } else if (moves.length > 1 && quest().kind !== 'race') {
      choosePromotion(moves);
    } else {
      applyMove(moves[0]);
    }
  }

  function moveHint() {
    let move;
    let detail = round().hint;
    const game = quest();
    if (game.kind === 'trail') {
      move = QuestRules.trailRoute(board, currentPiece, targets)?.[0];
      if (currentPiece !== round().start || targets.size !== round().targets.length) {
        detail = 'Try moving your piece to the green square.';
      }
    } else if (game.kind === 'race') {
      move = Chess.raceHint(board);
      if (lastMove) detail = 'Try the green square. Look for a pawn with room to move.';
    } else {
      const afterReply = game.turns && turnsRemaining < game.turns;
      const exact = afterReply ? '' : round().answer[0];
      const possible = Chess.legalMoves(board, 'w', afterReply ? undefined : round().start);
      const solves = candidate => QuestRules.plan(game, round(), board, candidate, turnsRemaining);
      move = possible.find(candidate => candidate.from + candidate.to + (candidate.promotion || '') === exact && solves(candidate))
        || possible.find(solves);
      if (afterReply) detail = 'One move left. Try the green square.';
    }
    if (move) selected = move.from;
    hints = move;
    status('Hint', detail);
    drawBoard();
  }

  function selectLevel(index) {
    levelIndex = index;
    const memory = memories.get(index);
    questIndex = memory?.questIndex ?? 0;
    roundIndex = memory?.roundIndex ?? firstRound(quest());
    start({ focusTarget: '[data-level="' + index + '"]' });
  }

  $('board').addEventListener('click', event => {
    const button = event.target.closest('button[data-square]');
    if (button) pickSquare(button.dataset.square);
  });
  $('board').addEventListener('keydown', event => {
    const shifts = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 8, ArrowUp: -8 };
    const offset = shifts[event.key];
    if (!offset || !event.target.dataset.square) return;
    event.preventDefault();
    const i = Chess.coords.indexOf(event.target.dataset.square);
    const next = i + offset;
    if (next < 0 || next > 63 || (Math.abs(offset) === 1 && Math.floor(i / 8) !== Math.floor(next / 8))) return;
    event.target.tabIndex = -1;
    focusSquare = Chess.coords[next];
    const button = $('board').querySelector('[data-square="' + focusSquare + '"]');
    button.tabIndex = 0;
    button.focus();
  });
  $('levels').addEventListener('click', event => {
    const button = event.target.closest('[data-level]');
    if (button) selectLevel(Number(button.dataset.level));
  });
  $('quests').addEventListener('click', event => {
    const button = event.target.closest('[data-quest]');
    if (!button) return;
    questIndex = Number(button.dataset.quest);
    roundIndex = firstRound(quest());
    start({ focusTarget: '#game-title' });
  });
  $('rounds').addEventListener('click', event => {
    const button = event.target.closest('[data-round]');
    if (!button) return;
    roundIndex = Number(button.dataset.round);
    start({ focusTarget: '[data-round="' + roundIndex + '"]' });
  });
  $('hint').addEventListener('click', moveHint);
  $('restart').addEventListener('click', () => start({ focusTarget: '#restart' }));
  $('next').addEventListener('click', () => {
    if (roundIndex < quest().rounds.length - 1) roundIndex++;
    else if (questIndex < level().quests.length - 1) {
      questIndex++;
      roundIndex = firstRound(quest());
    } else if (levelIndex < Trails.length - 1) {
      selectLevel(levelIndex + 1);
      return;
    } else {
      roundIndex = 0;
    }
    start({ focusTarget: '#game-title' });
  });
  $('parent-open').addEventListener('click', () => $('parents').showModal());
  $('parent-close').addEventListener('click', () => $('parents').close());
  $('promotion-close').addEventListener('click', () => $('promotion').close());
  $('promotion-choices').addEventListener('click', event => {
    const choice = event.target.closest('[data-promotion]');
    const move = pendingPromotion.find(candidate => candidate.promotion === choice?.dataset.promotion);
    if (move) applyMove(move);
  });
  $('read-aloud').hidden = !canPlayRecording && !canSpeak;
  $('read-aloud').addEventListener('click', () => {
    if (reading) stopReading();
    else readRound();
  });

  function drawSound() {
    $('sound').setAttribute('aria-pressed', String(sounds));
    $('sound').lastElementChild.textContent = sounds ? 'Sounds on' : 'Sounds off';
  }
  $('sound').addEventListener('click', () => {
    sounds = !sounds;
    drawSound();
    save();
    if (sounds) soundEffect(false);
  });

  if (Trails[saved.levelIndex]?.quests[saved.questIndex]?.rounds[saved.roundIndex]) {
    levelIndex = Number(saved.levelIndex);
    questIndex = Number(saved.questIndex);
    roundIndex = Number(saved.roundIndex);
  }
  $('stars').textContent = earned.size;
  drawSound();
  start();
})();
