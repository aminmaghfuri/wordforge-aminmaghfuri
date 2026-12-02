// Rendering: turns game state into DOM. No game logic lives here, only
// what the player sees — screens, tiles, tray, timer, feedback.

import { ROUND_SECONDS, COMBO_BONUS_PER_STEP } from './config.js';

function el(id) {
  return document.getElementById(id);
}

export function collectElements() {
  return {
    score: el('score'),
    forgedCount: el('forged-count'),
    combo: el('combo'),
    comboNext: el('combo-next'),
    best: el('best'),
    timerBar: el('timer-bar'),
    timerText: el('timer-text'),
    screenHowto: el('screen-howto'),
    screenPlay: el('screen-play'),
    screenEnd: el('screen-end'),
    feedback: el('feedback'),
    hand: el('hand'),
    tray: el('tray'),
    finalScore: el('final-score'),
    finalLine: el('final-line'),
    finalWords: el('final-words'),
    finalBest: el('final-best'),
    btnStart: el('btn-start'),
    btnAgain: el('btn-again'),
  };
}

function showScreen(els, name) {
  els.screenHowto.classList.toggle('hidden', name !== 'howto');
  els.screenPlay.classList.toggle('hidden', name !== 'play');
  els.screenEnd.classList.toggle('hidden', name !== 'end');
}

function renderHand(els, state) {
  const hand = els.hand;
  hand.innerHTML = '';
  state.tiles.forEach((word, i) => {
    const tile = document.createElement('button');
    tile.className = 'tile';
    tile.dataset.index = String(i);
    tile.type = 'button';
    if (state.picked.includes(i)) tile.classList.add('picked');
    const key = document.createElement('span');
    key.className = 'key';
    key.textContent = String(i + 1);
    tile.append(key, document.createTextNode(word));
    hand.append(tile);
  });
}

function renderTray(els, state) {
  const tray = els.tray;
  tray.innerHTML = '';
  if (state.forged.length === 0) {
    const empty = document.createElement('span');
    empty.className = 'tray-empty';
    empty.textContent = 'Nothing forged yet — the anvil is waiting.';
    tray.append(empty);
    return;
  }
  for (const f of state.forged) {
    const chip = document.createElement('span');
    chip.className = `forged-word tier-${f.tier}`;
    if (f.tier === 3) {
      const star = document.createElement('span');
      star.className = 'star';
      star.textContent = '★';
      chip.append(star);
    }
    chip.append(document.createTextNode(f.word));
    const pts = document.createElement('span');
    pts.className = 'pts';
    pts.textContent = `+${f.points}`;
    chip.append(pts);
    tray.append(chip);
  }
}

function renderEnd(els, state) {
  els.finalScore.textContent = String(state.score);
  const n = state.forged.length;
  els.finalLine.textContent =
    n === 0
      ? 'No words forged this time — the forge stays warm for another try.'
      : `You forged ${n} word${n === 1 ? '' : 's'} before the fire died.`;
  els.finalWords.innerHTML = '';
  for (const f of state.forged) {
    const chip = document.createElement('span');
    chip.className = `forged-word tier-${f.tier}`;
    if (f.tier === 3) {
      const star = document.createElement('span');
      star.className = 'star';
      star.textContent = '★';
      chip.append(star);
    }
    chip.append(document.createTextNode(f.word));
    const pts = document.createElement('span');
    pts.className = 'pts';
    pts.textContent = `+${f.points}`;
    chip.append(pts);
    els.finalWords.append(chip);
  }
  els.finalBest.textContent = state.bestForge
    ? `Best forge: ${state.bestForge.parts[0]} + ${state.bestForge.parts[1]} = ${state.bestForge.word} (+${state.bestForge.points})`
    : '';
}

export function render(els, state) {
  showScreen(els, state.screen);
  els.score.textContent = String(state.score);
  els.forgedCount.textContent = String(state.forged.length);
  els.combo.textContent = `×${state.combo}`;
  els.comboNext.textContent = `next +${Math.min(state.combo, 5) * COMBO_BONUS_PER_STEP}`;
  els.best.textContent = String(Math.max(state.best, state.score));
  const frac = Math.max(0, state.timeLeft / ROUND_SECONDS);
  els.timerBar.style.width = `${(frac * 100).toFixed(1)}%`;
  els.timerText.textContent = String(Math.ceil(state.timeLeft));
  els.feedback.className = `feedback ${state.feedback.kind}`;
  els.feedback.textContent = state.feedback.text;
  renderHand(els, state);
  renderTray(els, state);
  if (state.screen === 'end') renderEnd(els, state);
}
