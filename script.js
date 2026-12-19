/* Imposteri Shqip – logjika e lojës.
   Fjalët ndodhen në words.js (variabla globale `wordBank`). */

const STORAGE = {
  stats: "imposteriShqipStats",
  names: "imposteriShqipNames",
  theme: "imposteriShqipTheme",
  allowed: "imposteriShqipAllowedThemes",
  settings: "imposteriShqipSettings",
  players: "imposteriShqipPlayers",
  history: "imposteriShqipHistory",
  used: "imposteriShqipUsedPairs",
  custom: "imposteriShqipCustomWords"
};

const CUSTOM_THEME = "Fjalët e mia";
const MIN_PLAYERS = 3;
const MAX_PLAYERS = 20;
const HISTORY_LIMIT = 20;
const POINTS = { civil: 1, imposter: 3, guessBonus: 1 };

const THEME_META = {
  "Ushqime": { icon: "🍕" },
  "Sporte": { icon: "⚽" },
  "Teknologji": { icon: "💻" },
  "Shkollë": { icon: "🎒", label: "Shkollë dhe Edukim" },
  "Profesione": { icon: "👩‍⚕️" },
  "Kafshë": { icon: "🦊" },
  "Qytete": { icon: "🏙️" },
  "Filma": { icon: "🎬" },
  "Lojëra": { icon: "🎮", label: "Lojëra Video" },
  "Natyrë": { icon: "🌲" },
  "Automjete": { icon: "🚗" },
  "Vende dhe Shtete": { icon: "🌍" },
  "Klube Futbolli": { icon: "🏟️" },
  "Seriale": { icon: "📺" },
  "Personazhe të njohur": { icon: "⭐" },
  "Marka": { icon: "🏷️" },
  "Muzikë": { icon: "🎵" },
  "Të tjera": { icon: "🎲" },
  [CUSTOM_THEME]: { icon: "✏️" }
};

const DEFAULT_SETTINGS = {
  players: 6,
  imposters: 1,
  mode: "similar",
  time: 60,
  vote: "group",
  showTheme: true,
  lastChance: true,
  sound: true
};

/* ---------- Ndihmës ---------- */

const $ = (id) => document.getElementById(id);

function readJSON(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ruajtja mund të mos lejohet (p.sh. modaliteti privat) */
  }
}

function randomInt(max) {
  if (window.crypto?.getRandomValues) {
    const buffer = new Uint32Array(1);
    window.crypto.getRandomValues(buffer);
    return buffer[0] % max;
  }
  return Math.floor(Math.random() * max);
}

function randomItem(items) {
  return items[randomInt(items.length)];
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function formatTime(totalSeconds) {
  const s = Math.max(0, Math.round(totalSeconds));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

function themeLabel(theme) {
  return THEME_META[theme]?.label || theme;
}

function themeIcon(theme) {
  return THEME_META[theme]?.icon || "🎲";
}

function plural(count, one, many) {
  return count === 1 ? one : many;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/* ---------- Elementet ---------- */

const screens = {
  setup: $("setupScreen"),
  reveal: $("revealScreen"),
  discussion: $("discussionScreen"),
  vote: $("voteScreen")
};

const els = {
  playerCount: $("playerCount"),
  imposterCount: $("imposterCount"),
  imposterHint: $("imposterHint"),
  playerNames: $("playerNames"),
  themeFilters: $("themeFilters"),
  themeWarning: $("themeWarning"),
  themeSummary: $("themeSummary"),
  startGame: $("startGame"),
  showThemeToggle: $("showThemeToggle"),
  lastChanceToggle: $("lastChanceToggle"),
  civilWins: $("civilWins"),
  imposterWins: $("imposterWins"),
  roundsPlayed: $("roundsPlayed"),
  themeToggle: $("themeToggle"),
  soundToggle: $("soundToggle"),

  roundTheme: $("roundTheme"),
  playerProgress: $("playerProgress"),
  progressDots: $("progressDots"),
  passLabel: $("passLabel"),
  playerTurn: $("playerTurn"),
  flipCard: $("flipCard"),
  cardBack: $("cardBack"),
  cardRole: $("cardRole"),
  secretWord: $("secretWord"),
  cardSub: $("cardSub"),
  revealInstruction: $("revealInstruction"),
  revealWord: $("revealWord"),
  nextPlayer: $("nextPlayer"),

  discussionRound: $("discussionRound"),
  discussionTheme: $("discussionTheme"),
  timerRing: $("timerRing"),
  ringProgress: $("ringProgress"),
  timerDisplay: $("timerDisplay"),
  timerStatus: $("timerStatus"),
  pauseTimer: $("pauseTimer"),
  addTime: $("addTime"),
  goToVote: $("goToVote"),
  firstSpeaker: $("firstSpeaker"),
  speakerList: $("speakerList"),

  voteEyebrow: $("voteEyebrow"),
  voteTitle: $("voteTitle"),
  voteHint: $("voteHint"),
  voteCover: $("voteCover"),
  voteCoverName: $("voteCoverName"),
  voteCoverButton: $("voteCoverButton"),
  voteGrid: $("voteGrid"),
  tally: $("tally"),
  voteActions: $("voteActions"),
  backToDiscussion: $("backToDiscussion"),
  skipVote: $("skipVote"),

  resultModal: $("resultModal"),
  resultEyebrow: $("resultEyebrow"),
  winnerText: $("winnerText"),
  resultSub: $("resultSub"),
  guessBox: $("guessBox"),
  guessName: $("guessName"),
  guessRight: $("guessRight"),
  guessWrong: $("guessWrong"),
  resultList: $("resultList"),
  resultImposter: $("resultImposter"),
  resultCivilWord: $("resultCivilWord"),
  resultImposterWord: $("resultImposterWord"),
  pointsList: $("pointsList"),
  resultActions: $("resultActions"),
  continueActions: $("continueActions"),
  continueRound: $("continueRound"),
  closeResult: $("closeResult"),
  playAgain: $("playAgain"),

  confirmModal: $("confirmModal"),
  confirmTitle: $("confirmTitle"),
  confirmText: $("confirmText"),
  confirmYes: $("confirmYes"),
  confirmNo: $("confirmNo"),

  rulesModal: $("rulesModal"),
  leaderboardModal: $("leaderboardModal"),
  leaderboardList: $("leaderboardList"),
  historyList: $("historyList"),
  resetStats: $("resetStats"),

  customModal: $("customModal"),
  customWords: $("customWords"),
  customCount: $("customCount"),

  toast: $("toast"),
  confetti: $("confetti")
};

/* ---------- Gjendja ---------- */

let settings = { ...DEFAULT_SETTINGS, ...readJSON(STORAGE.settings, {}) };
let stats = { civil: 0, imposter: 0, rounds: 0, ...readJSON(STORAGE.stats, {}) };
let savedNames = readJSON(STORAGE.names, []);
let playerStats = readJSON(STORAGE.players, {});
let history = readJSON(STORAGE.history, []);
let usedPairs = new Set(readJSON(STORAGE.used, []));
let customText = localStorage.getItem(STORAGE.custom) || "";
let customCategory = parseCustomWords(customText);
let colorTheme = loadColorTheme();
let allowedThemes = loadAllowedThemes();

let game = null;
let timerId = null;
let audioContext = null;
let confirmAction = null;
let toastTimer = null;

if (!Array.isArray(savedNames)) savedNames = [];
if (!Array.isArray(history)) history = [];

function saveSettings() {
  writeJSON(STORAGE.settings, settings);
}

/* ---------- Tema (dark/light) ---------- */

function loadColorTheme() {
  const stored = localStorage.getItem(STORAGE.theme);
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function applyColorTheme(theme) {
  colorTheme = theme;
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(STORAGE.theme, theme);
  els.themeToggle.textContent = theme === "light" ? "☀" : "☾";
  els.themeToggle.title = theme === "light" ? "Kalo në temën e errët" : "Kalo në temën e çelët";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#f4f7fb" : "#101113");
}

/* ---------- Kategoritë ---------- */

function allCategories() {
  return customCategory ? [...wordBank, customCategory] : [...wordBank];
}

function getThemeNames() {
  return allCategories().map((category) => category.theme);
}

function loadAllowedThemes() {
  const saved = readJSON(STORAGE.allowed, null);
  const valid = getThemeNames();
  return Array.isArray(saved) ? saved.filter((theme) => valid.includes(theme)) : wordBank.map((c) => c.theme);
}

function saveAllowedThemes() {
  writeJSON(STORAGE.allowed, allowedThemes);
}

function parseCustomWords(text) {
  const pairs = [];
  const seen = new Set();
  text.split(/\r?\n/).forEach((line) => {
    const clean = line.trim();
    if (!clean) return;
    const [first, ...rest] = clean.split(/\s*(?:,|;|\||\/|\s[-–—]\s)\s*/);
    const civil = first.trim().slice(0, 40);
    const imposter = rest.join(" ").trim().slice(0, 40) || null;
    const key = civil.toLowerCase();
    if (!civil || seen.has(key)) return;
    seen.add(key);
    pairs.push([civil, imposter]);
  });
  return pairs.length >= 2 ? { theme: CUSTOM_THEME, pairs, custom: true } : null;
}

function pairKey(theme, pair) {
  return `${theme}|${pair[0]}`;
}

function pickWords(categories) {
  let pools = categories
    .map((category) => ({
      category,
      pairs: category.pairs.filter((pair) => !usedPairs.has(pairKey(category.theme, pair)))
    }))
    .filter((pool) => pool.pairs.length);

  if (!pools.length) {
    // Të gjitha çiftet janë përdorur – fillo nga e para për këto kategori.
    categories.forEach((category) => {
      category.pairs.forEach((pair) => usedPairs.delete(pairKey(category.theme, pair)));
    });
    pools = categories.map((category) => ({ category, pairs: category.pairs }));
  }

  const pool = randomItem(pools);
  const pair = randomItem(pool.pairs);
  usedPairs.add(pairKey(pool.category.theme, pair));
  writeJSON(STORAGE.used, [...usedPairs]);

  let [civilWord, imposterWord] = pair;
  if (!imposterWord) {
    const others = pool.category.pairs.map((p) => p[0]).filter((word) => word !== civilWord);
    imposterWord = others.length ? randomItem(others) : "?";
  }

  return { theme: pool.category.theme, civilWord, imposterWord };
}

/* ---------- Lojtarët ---------- */

function defaultPlayerName(index) {
  return `Lojtari ${index + 1}`;
}

function maxImposters(players) {
  return clamp(Math.floor((players - 1) / 2), 1, 3);
}

function nameInputs() {
  return Array.from(els.playerNames.querySelectorAll("input"));
}

function getPlayerNames(useFallbacks = true) {
  return nameInputs().map((input, index) => {
    const name = input.value.trim();
    return useFallbacks ? name || defaultPlayerName(index) : name;
  });
}

function uniqueNames(names) {
  const counts = {};
  return names.map((name) => {
    const key = name.toLowerCase();
    counts[key] = (counts[key] || 0) + 1;
    return counts[key] > 1 ? `${name} (${counts[key]})` : name;
  });
}

function saveNames() {
  const names = [...savedNames];
  getPlayerNames(false).forEach((name, index) => {
    names[index] = name;
  });
  savedNames = names;
  writeJSON(STORAGE.names, names);
}

function renderPlayerNameInputs() {
  const players = settings.players;
  const currentNames = getPlayerNames(false);
  els.playerNames.innerHTML = "";

  for (let index = 0; index < players; index += 1) {
    const field = el("label", "name-field");
    const badge = el("span", "name-badge", String(index + 1));
    const input = document.createElement("input");
    input.type = "text";
    input.maxLength = 20;
    input.placeholder = defaultPlayerName(index);
    input.value = currentNames[index] ?? savedNames[index] ?? "";
    input.autocomplete = "off";
    input.enterKeyHint = "next";
    input.setAttribute("aria-label", `Emri i lojtarit ${index + 1}`);
    input.addEventListener("input", saveNames);
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        const next = nameInputs()[index + 1];
        if (next) next.focus();
        else input.blur();
      }
    });
    field.append(badge, input);
    els.playerNames.appendChild(field);
  }

  saveNames();
}

function setPlayerCount(value) {
  settings.players = clamp(Number(value) || MIN_PLAYERS, MIN_PLAYERS, MAX_PLAYERS);
  els.playerCount.value = settings.players;
  settings.imposters = clamp(settings.imposters, 1, maxImposters(settings.players));
  saveSettings();
  renderPlayerNameInputs();
  renderImposterControl();
}

function setImposterCount(value) {
  settings.imposters = clamp(value, 1, maxImposters(settings.players));
  saveSettings();
  renderImposterControl();
}

function renderImposterControl() {
  const max = maxImposters(settings.players);
  els.imposterCount.value = settings.imposters;
  els.imposterCount.max = max;
  $("decreaseImposters").disabled = settings.imposters <= 1;
  $("increaseImposters").disabled = settings.imposters >= max;
  $("decreasePlayers").disabled = settings.players <= MIN_PLAYERS;
  $("increasePlayers").disabled = settings.players >= MAX_PLAYERS;
  const civils = settings.players - settings.imposters;
  els.imposterHint.textContent = `${civils} civilë kundër ${settings.imposters} ${plural(settings.imposters, "imposteri", "imposterëve")} · maks. ${max}`;
}

/* ---------- Cilësimet ---------- */

function renderSegments(containerId, attr, value) {
  $(containerId).querySelectorAll(`[data-${attr}]`).forEach((button) => {
    const active = String(button.dataset[attr]) === String(value);
    button.classList.toggle("active", active);
    button.setAttribute("aria-checked", String(active));
  });
}

function renderSettings() {
  renderSegments("modeChoices", "mode", settings.mode);
  renderSegments("timerChoices", "time", settings.time);
  renderSegments("voteChoices", "vote", settings.vote);
  els.showThemeToggle.checked = settings.showTheme;
  els.lastChanceToggle.checked = settings.lastChance;
  els.soundToggle.textContent = settings.sound ? "🔊" : "🔇";
  els.soundToggle.setAttribute("aria-pressed", String(settings.sound));
}

function bindSegments(containerId, attr, key, transform = (v) => v) {
  $(containerId).addEventListener("click", (event) => {
    const button = event.target.closest(`[data-${attr}]`);
    if (!button) return;
    settings[key] = transform(button.dataset[attr]);
    saveSettings();
    renderSettings();
    playTone(540, 0.05);
  });
}

/* ---------- Filtri i temave ---------- */

function renderThemeFilters() {
  els.themeFilters.innerHTML = "";
  allCategories().forEach((category) => {
    const option = el("label", "theme-option");
    const icon = el("span", "theme-icon", themeIcon(category.theme));
    const text = el("span", "theme-text");
    text.append(el("strong", "", themeLabel(category.theme)), el("small", "", `${category.pairs.length} fjalë`));
    const input = document.createElement("input");
    input.type = "checkbox";
    input.value = category.theme;
    input.checked = allowedThemes.includes(category.theme);
    input.addEventListener("change", () => {
      allowedThemes = Array.from(els.themeFilters.querySelectorAll("input:checked")).map((box) => box.value);
      saveAllowedThemes();
      updateThemeSummary();
    });
    option.append(icon, text, input, el("span", "switch"));
    els.themeFilters.appendChild(option);
  });
  updateThemeSummary();
}

function updateThemeSummary() {
  const active = allCategories().filter((category) => allowedThemes.includes(category.theme));
  const words = active.reduce((sum, category) => sum + category.pairs.length, 0);
  const hasThemes = active.length > 0;
  els.themeWarning.classList.toggle("hidden", hasThemes);
  els.startGame.disabled = !hasThemes;
  els.themeSummary.textContent = hasThemes
    ? `${active.length} ${plural(active.length, "kategori aktive", "kategori aktive")} · ${words} fjalë në lojë`
    : "Asnjë kategori e zgjedhur.";
}

function setAllThemeFilters(checked) {
  allowedThemes = checked ? getThemeNames() : [];
  saveAllowedThemes();
  renderThemeFilters();
}

/* ---------- Tinguj & dridhje ---------- */

function playTone(frequency = 660, duration = 0.12, type = "sine", delay = 0) {
  if (!settings.sound) return;
  try {
    audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext.state === "suspended") audioContext.resume();
    const start = audioContext.currentTime + delay;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.frequency.value = frequency;
    oscillator.type = type;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.16, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);
  } catch {
    /* audio jo i disponueshëm */
  }
}

function playMelody(notes, type = "triangle") {
  notes.forEach(([frequency, delay, duration = 0.18]) => playTone(frequency, duration, type, delay));
}

function vibrate(pattern) {
  if (settings.sound && navigator.vibrate) navigator.vibrate(pattern);
}

/* ---------- Navigimi & modalet ---------- */

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.remove("active"));
  screens[name].classList.add("active");
  document.body.dataset.screen = name;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openModal(modal) {
  modal.classList.remove("hidden");
  const focusTarget = modal.querySelector(".main-action:not(.hidden), button:not(.hidden)");
  setTimeout(() => focusTarget?.focus({ preventScroll: true }), 50);
}

function closeModal(modal) {
  modal.classList.add("hidden");
}

function askConfirm(title, text, yesLabel, action) {
  els.confirmTitle.textContent = title;
  els.confirmText.textContent = text;
  els.confirmYes.textContent = yesLabel;
  confirmAction = action;
  openModal(els.confirmModal);
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.add("hidden"), 2200);
}

/* ---------- Fillimi i lojës ---------- */

function startGame() {
  const categories = allCategories().filter((category) => allowedThemes.includes(category.theme));
  if (!categories.length) {
    updateThemeSummary();
    els.themeWarning.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  closeModal(els.resultModal);
  stopTimer();

  const names = uniqueNames(getPlayerNames(true));
  const count = names.length;
  const imposterTotal = clamp(settings.imposters, 1, maxImposters(count));
  const imposterSet = new Set(shuffle([...Array(count).keys()]).slice(0, imposterTotal));
  const words = pickWords(categories);

  game = {
    players: names.map((name, index) => ({
      name,
      role: imposterSet.has(index) ? "imposter" : "civil",
      alive: true,
      seen: false
    })),
    mode: settings.mode,
    theme: words.theme,
    civilWord: words.civilWord,
    imposterWord: words.imposterWord,
    revealIndex: 0,
    revealed: false,
    round: 1,
    order: [],
    timer: { total: settings.time, remaining: settings.time, elapsed: 0, running: false, last: 0, ended: false },
    vote: null,
    lastEliminated: null,
    finished: false
  };

  els.roundTheme.textContent = settings.showTheme ? `${themeIcon(game.theme)} ${themeLabel(game.theme)}` : "E fshehtë 🤫";
  renderProgressDots();
  prepareReveal();
  showScreen("reveal");
  playMelody([[523, 0], [659, 0.1], [784, 0.2]]);
}

/* ---------- Shpërndarja e fjalëve ---------- */

function renderProgressDots() {
  els.progressDots.innerHTML = "";
  game.players.forEach((player, index) => {
    const dot = el("span", "dot");
    if (index < game.revealIndex) dot.classList.add("done");
    if (index === game.revealIndex) dot.classList.add("current");
    dot.title = player.name;
    els.progressDots.appendChild(dot);
  });
}

function prepareReveal() {
  const player = game.players[game.revealIndex];
  game.revealed = false;
  els.playerProgress.textContent = `${game.revealIndex + 1}/${game.players.length}`;
  els.passLabel.textContent = game.revealIndex === 0 ? "Fillon" : "Jepja pajisjen";
  els.playerTurn.textContent = player.name;
  els.revealInstruction.textContent = "Sigurohu që askush tjetër nuk po shikon.";
  els.flipCard.classList.remove("flipped");
  els.flipCard.setAttribute("aria-label", `${player.name}, kthe kartën për të parë fjalën`);
  els.cardBack.classList.remove("is-imposter");
  els.revealWord.classList.remove("hidden");
  els.nextPlayer.classList.add("hidden");
  renderProgressDots();
}

function revealWord() {
  if (!game || game.revealed) return;
  const player = game.players[game.revealIndex];
  const isImposter = player.role === "imposter";
  const blankImposter = isImposter && game.mode === "blank";
  const themeText = `Tema: ${themeLabel(game.theme)}`;

  els.cardBack.classList.toggle("is-imposter", blankImposter);
  if (blankImposter) {
    els.cardRole.textContent = "Ti je";
    els.secretWord.textContent = "IMPOSTERI";
    const partners = game.players.filter((p) => p.role === "imposter" && p !== player).map((p) => p.name);
    els.cardSub.textContent = [
      settings.showTheme ? themeText : "Mos u zbulo!",
      partners.length ? `Partner: ${partners.join(", ")}` : ""
    ].filter(Boolean).join(" · ");
  } else {
    els.cardRole.textContent = "Fjala jote";
    els.secretWord.textContent = isImposter ? game.imposterWord : game.civilWord;
    els.cardSub.textContent = settings.showTheme ? themeText : "";
  }
  fitSecretWord();

  game.revealed = true;
  player.seen = true;
  els.flipCard.classList.add("flipped");
  els.revealInstruction.textContent = "Mbaje mend, pastaj fshihe para se ta japësh pajisjen.";
  els.revealWord.classList.add("hidden");
  els.nextPlayer.classList.remove("hidden");
  els.nextPlayer.textContent = game.revealIndex === game.players.length - 1 ? "Fshihe dhe fillo diskutimin" : "Fshihe dhe kalo më tej";
  setTimeout(() => els.nextPlayer.focus({ preventScroll: true }), 60);
  playTone(620 + game.revealIndex * 14, 0.1);
  vibrate(30);
}

function fitSecretWord() {
  const length = els.secretWord.textContent.length;
  els.secretWord.style.setProperty("--word-scale", length > 16 ? 0.55 : length > 11 ? 0.7 : length > 8 ? 0.85 : 1);
}

function nextPlayer() {
  if (!game || !game.revealed) return;
  game.revealed = false;
  els.flipCard.classList.remove("flipped");
  els.nextPlayer.classList.add("hidden");
  playTone(440, 0.06);

  // Prit derisa karta të kthehet para se të ndryshojmë tekstin.
  setTimeout(() => {
    els.secretWord.textContent = "";
    els.cardSub.textContent = "";
    game.revealIndex += 1;
    if (game.revealIndex >= game.players.length) {
      startDiscussion();
    } else {
      prepareReveal();
    }
  }, 420);
}

/* ---------- Diskutimi ---------- */

function alivePlayers() {
  return game.players.map((player, index) => ({ ...player, index })).filter((player) => player.alive);
}

function buildSpeakingOrder() {
  const alive = alivePlayers();
  let candidates = alive;
  // Në mënyrën "Pa fjalë" imposteri nuk fillon i pari – do ishte e padrejtë.
  if (game.mode === "blank") {
    const civils = alive.filter((player) => player.role === "civil");
    if (civils.length) candidates = civils;
  }
  const starter = randomItem(candidates);
  const startPos = alive.findIndex((player) => player.index === starter.index);
  return [...alive.slice(startPos), ...alive.slice(0, startPos)].map((player) => player.index);
}

function startDiscussion() {
  game.order = buildSpeakingOrder();
  const total = settings.time;
  game.timer = { total, remaining: total, elapsed: 0, running: true, last: performance.now(), ended: false };

  els.discussionRound.textContent = `Raundi ${game.round}`;
  els.discussionTheme.textContent = settings.showTheme ? `${themeIcon(game.theme)} ${themeLabel(game.theme)}` : "Tema e fshehtë";
  els.timerStatus.textContent = "Secili thotë një fjalë që lidhet me fjalën e tij.";
  els.timerRing.classList.remove("ended", "warning", "paused");
  els.timerRing.classList.toggle("infinite", total === 0);
  els.pauseTimer.textContent = "Pauzë";
  els.addTime.classList.toggle("hidden", total === 0);
  els.goToVote.classList.remove("pulse");

  const starter = game.players[game.order[0]];
  els.firstSpeaker.textContent = `🎤 ${starter.name} fillon i pari, pastaj vazhdoni me radhë.`;
  els.speakerList.innerHTML = "";
  game.order.forEach((index) => els.speakerList.appendChild(el("li", "", game.players[index].name)));

  const eliminated = game.players.filter((player) => !player.alive);
  eliminated.forEach((player) => els.speakerList.appendChild(el("li", "out", player.name)));

  updateTimerUI();
  showScreen("discussion");
  startTimer();
}

function startTimer() {
  stopTimer();
  game.timer.last = performance.now();
  timerId = setInterval(tickTimer, 200);
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

function tickTimer() {
  const timer = game.timer;
  const now = performance.now();
  const delta = (now - timer.last) / 1000;
  timer.last = now;
  if (!timer.running || timer.ended) return;

  if (timer.total === 0) {
    timer.elapsed += delta;
    updateTimerUI();
    return;
  }

  const before = Math.ceil(timer.remaining);
  timer.remaining = Math.max(0, timer.remaining - delta);
  const after = Math.ceil(timer.remaining);

  if (after !== before && after <= 5 && after > 0) {
    playTone(880, 0.07, "square");
  }

  if (timer.remaining <= 0) {
    timer.ended = true;
    stopTimer();
    els.timerRing.classList.add("ended");
    els.timerStatus.textContent = "⏰ Koha mbaroi! Kaloni te votimi.";
    els.goToVote.classList.add("pulse");
    playMelody([[392, 0, 0.25], [330, 0.25, 0.25], [262, 0.5, 0.45]], "sawtooth");
    vibrate([200, 100, 200, 100, 400]);
  }
  updateTimerUI();
}

function updateTimerUI() {
  const timer = game.timer;
  const circumference = 2 * Math.PI * 54;
  els.ringProgress.style.strokeDasharray = String(circumference);

  if (timer.total === 0) {
    els.timerDisplay.textContent = formatTime(timer.elapsed);
    els.ringProgress.style.strokeDashoffset = "0";
    return;
  }

  const ratio = timer.total ? timer.remaining / timer.total : 0;
  els.timerDisplay.textContent = formatTime(Math.ceil(timer.remaining));
  els.ringProgress.style.strokeDashoffset = String(circumference * (1 - clamp(ratio, 0, 1)));
  els.timerRing.classList.toggle("warning", !timer.ended && timer.remaining <= 10);
}

function togglePause() {
  if (!game || game.timer.ended) return;
  game.timer.running = !game.timer.running;
  game.timer.last = performance.now();
  els.pauseTimer.textContent = game.timer.running ? "Pauzë" : "Vazhdo";
  els.timerRing.classList.toggle("paused", !game.timer.running);
  els.timerStatus.textContent = game.timer.running ? "Diskutimi vazhdon…" : "⏸ Në pauzë";
}

function addThirtySeconds() {
  if (!game || game.timer.total === 0) return;
  const timer = game.timer;
  timer.remaining += 30;
  timer.total = Math.max(timer.total, timer.remaining);
  if (timer.ended) {
    timer.ended = false;
    timer.running = true;
    els.timerRing.classList.remove("ended");
    els.goToVote.classList.remove("pulse");
    els.pauseTimer.textContent = "Pauzë";
    els.timerStatus.textContent = "+30 sekonda. Vazhdoni!";
    startTimer();
  }
  updateTimerUI();
  playTone(700, 0.08);
}

/* ---------- Votimi ---------- */

function goToVote() {
  stopTimer();
  const alive = alivePlayers().map((player) => player.index);
  game.vote = settings.vote === "secret"
    ? { type: "secret", voters: shuffle(alive), current: 0, votes: {}, covered: true }
    : { type: "group" };
  renderVote();
  showScreen("vote");
}

function renderVote() {
  const vote = game.vote;
  els.tally.classList.add("hidden");
  els.voteGrid.classList.remove("hidden");
  els.voteActions.classList.remove("hidden");
  els.voteCover.classList.add("hidden");
  els.voteHint.classList.remove("hidden");
  els.voteEyebrow.textContent = `Votimi · Raundi ${game.round}`;

  if (vote.type === "group") {
    els.voteTitle.textContent = "Kush është imposteri?";
    els.voteHint.textContent = "Diskutoni dhe zgjidhni bashkërisht lojtarin që dyshoni.";
    renderVoteGrid(null, (index) => {
      askConfirm(
        `Eliminoni ${game.players[index].name}?`,
        "Roli i tij/saj do të zbulohet menjëherë.",
        "Elimino",
        () => eliminate(index)
      );
    });
    return;
  }

  const voterIndex = vote.voters[vote.current];
  const voter = game.players[voterIndex];
  els.voteTitle.textContent = `Votim sekret ${vote.current + 1}/${vote.voters.length}`;

  if (vote.covered) {
    els.voteCover.classList.remove("hidden");
    els.voteCoverName.textContent = voter.name;
    els.voteGrid.classList.add("hidden");
    els.voteHint.classList.add("hidden");
    els.voteActions.classList.add("hidden");
    setTimeout(() => els.voteCoverButton.focus({ preventScroll: true }), 50);
    return;
  }

  els.voteHint.textContent = `${voter.name}, kë mendon se është imposteri?`;
  els.voteActions.classList.add("hidden");
  renderVoteGrid(voterIndex, (index) => {
    vote.votes[index] = (vote.votes[index] || 0) + 1;
    vote.current += 1;
    vote.covered = true;
    playTone(600, 0.06);
    vibrate(20);
    showToast("Vota u regjistrua ✓");
    if (vote.current >= vote.voters.length) {
      showTally();
    } else {
      renderVote();
    }
  });
}

function renderVoteGrid(excludeIndex, onPick, onlyIndexes = null) {
  els.voteGrid.innerHTML = "";
  game.players.forEach((player, index) => {
    if (onlyIndexes && !onlyIndexes.includes(index)) return;
    const button = el("button", "vote-button");
    button.type = "button";
    const avatar = el("span", "avatar", player.name.trim().charAt(0).toUpperCase() || "?");
    avatar.style.setProperty("--hue", String((index * 47) % 360));
    button.append(avatar, el("span", "vote-name", player.name));
    if (!player.alive) {
      button.disabled = true;
      button.classList.add("out");
      button.append(el("small", "", "Eliminuar"));
    } else if (index === excludeIndex) {
      button.disabled = true;
      button.append(el("small", "", "Ti"));
    } else {
      button.addEventListener("click", () => onPick(index));
    }
    els.voteGrid.appendChild(button);
  });
}

function showTally() {
  const votes = game.vote.votes;
  const entries = alivePlayers()
    .map((player) => ({ index: player.index, name: player.name, count: votes[player.index] || 0 }))
    .sort((a, b) => b.count - a.count);
  const totalVotes = game.vote.voters.length;
  const top = entries[0].count;
  const leaders = entries.filter((entry) => entry.count === top && top > 0);

  els.voteTitle.textContent = "Rezultati i votimit";
  els.voteGrid.classList.add("hidden");
  els.voteCover.classList.add("hidden");
  els.tally.classList.remove("hidden");
  els.tally.innerHTML = "";

  entries.forEach((entry) => {
    const row = el("div", "tally-row");
    if (leaders.some((leader) => leader.index === entry.index)) row.classList.add("leader");
    const bar = el("span", "tally-bar");
    bar.style.setProperty("--w", `${totalVotes ? (entry.count / totalVotes) * 100 : 0}%`);
    row.append(el("span", "tally-name", entry.name), bar, el("strong", "", String(entry.count)));
    els.tally.appendChild(row);
  });

  const actions = el("div", "button-row");
  if (leaders.length === 1) {
    els.voteHint.textContent = `${leaders[0].name} mori më shumë vota.`;
    const button = el("button", "main-action", `Zbulo rolin e ${leaders[0].name}`);
    button.type = "button";
    button.addEventListener("click", () => eliminate(leaders[0].index));
    actions.appendChild(button);
  } else {
    els.voteHint.textContent = `Barazim mes ${leaders.map((l) => l.name).join(", ")}! Vendosni bashkërisht ose kaloni raundin.`;
    leaders.forEach((leader) => {
      const button = el("button", "secondary-action", `Elimino ${leader.name}`);
      button.type = "button";
      button.addEventListener("click", () => eliminate(leader.index));
      actions.appendChild(button);
    });
  }
  els.tally.appendChild(actions);
  els.voteActions.classList.remove("hidden");
  playMelody([[523, 0, 0.1], [523, 0.12, 0.1], [784, 0.24, 0.2]]);
}

function skipVote() {
  askConfirm("Askush nuk eliminohet?", "Do të fillojë një raund i ri diskutimi me të njëjtët lojtarë.", "Po, vazhdo", () => {
    game.round += 1;
    startDiscussion();
  });
}

/* ---------- Eliminimi & fundi ---------- */

function eliminate(index) {
  const player = game.players[index];
  player.alive = false;
  game.lastEliminated = index;

  const alive = alivePlayers();
  const impostersLeft = alive.filter((p) => p.role === "imposter").length;
  const civilsLeft = alive.length - impostersLeft;
  const wasImposter = player.role === "imposter";

  resetResultModal();
  els.resultEyebrow.textContent = `Eliminimi · Raundi ${game.round}`;
  els.winnerText.textContent = wasImposter ? `${player.name} ishte IMPOSTER! 🕵️` : `${player.name} ishte civil. 😬`;
  els.winnerText.className = wasImposter ? "civil-color" : "imposter-color";
  openModal(els.resultModal);

  if (wasImposter) {
    playMelody([[523, 0], [659, 0.12], [784, 0.24], [1047, 0.36, 0.3]]);
    vibrate([60, 40, 60]);
  } else {
    playMelody([[330, 0, 0.2], [262, 0.2, 0.35]], "sawtooth");
    vibrate(250);
  }

  if (impostersLeft === 0) {
    if (settings.lastChance) {
      els.resultSub.textContent = "Të gjithë imposterët u kapën… por loja nuk ka mbaruar ende!";
      els.guessName.textContent = player.name;
      els.guessBox.classList.remove("hidden");
      els.resultActions.classList.add("hidden");
      setTimeout(() => els.guessRight.focus({ preventScroll: true }), 60);
    } else {
      endGame("civil", null, `${player.name} ishte imposteri i fundit.`);
    }
    return;
  }

  if (impostersLeft >= civilsLeft) {
    endGame("imposter", null, `${player.name} ishte civil. Mbetën ${impostersLeft} ${plural(impostersLeft, "imposter", "imposterë")} dhe vetëm ${civilsLeft} ${plural(civilsLeft, "civil", "civilë")}.`);
    return;
  }

  els.resultSub.textContent = wasImposter
    ? `Mbeten edhe ${impostersLeft} ${plural(impostersLeft, "imposter", "imposterë")} mes ${alive.length} lojtarëve.`
    : `Imposteri është ende mes jush! Mbeten ${alive.length} lojtarë.`;
  els.resultActions.classList.add("hidden");
  els.continueActions.classList.remove("hidden");
}

function resetResultModal() {
  els.guessBox.classList.add("hidden");
  els.resultList.classList.add("hidden");
  els.pointsList.classList.add("hidden");
  els.continueActions.classList.add("hidden");
  els.resultActions.classList.remove("hidden");
  els.resultSub.textContent = "";
  els.winnerText.className = "";
}

function continueAfterElimination() {
  closeModal(els.resultModal);
  game.round += 1;
  startDiscussion();
}

function endGame(winner, guessedBy = null, sub = "") {
  if (!game || game.finished) return;
  game.finished = true;
  stopTimer();

  const imposters = game.players.filter((player) => player.role === "imposter");
  const winners = game.players.filter((player) => player.role === winner);
  const imposterNames = imposters.map((player) => player.name).join(", ");

  stats[winner] += 1;
  stats.rounds += 1;
  writeJSON(STORAGE.stats, stats);
  renderStats();

  const awarded = [];
  game.players.forEach((player, index) => {
    const entry = playerStats[player.name] || { points: 0, wins: 0, games: 0, imposterGames: 0 };
    entry.games += 1;
    if (player.role === "imposter") entry.imposterGames += 1;
    let gained = 0;
    if (player.role === winner) {
      entry.wins += 1;
      gained += winner === "civil" ? POINTS.civil : POINTS.imposter;
    }
    if (guessedBy === index) gained += POINTS.guessBonus;
    entry.points += gained;
    playerStats[player.name] = entry;
    if (gained) awarded.push({ name: player.name, gained });
  });
  writeJSON(STORAGE.players, playerStats);

  history.unshift({
    at: Date.now(),
    theme: game.theme,
    civilWord: game.civilWord,
    imposterWord: game.mode === "blank" ? null : game.imposterWord,
    imposters: imposterNames,
    winner,
    rounds: game.round,
    guessed: guessedBy !== null
  });
  history = history.slice(0, HISTORY_LIMIT);
  writeJSON(STORAGE.history, history);

  const many = imposters.length > 1;
  els.resultEyebrow.textContent = "Fund loje";
  els.winnerText.textContent = winner === "civil"
    ? "Civilët fituan! 🎉"
    : guessedBy !== null
      ? `${game.players[guessedBy].name} e gjeti fjalën! 🕵️`
      : many ? "Imposterët fituan! 🕵️" : "Imposteri fitoi! 🕵️";
  els.winnerText.className = winner === "civil" ? "civil-color" : "imposter-color";
  els.resultSub.textContent = guessedBy !== null
    ? `Fjala ishte „${game.civilWord}“. ${many ? "Imposterët fituan" : "Imposteri fitoi"} me shansin e fundit.`
    : sub;

  els.guessBox.classList.add("hidden");
  els.continueActions.classList.add("hidden");
  els.resultActions.classList.remove("hidden");
  els.resultList.classList.remove("hidden");
  els.resultList.querySelector("span").textContent = many ? "Imposterët" : "Imposteri";
  els.resultImposter.textContent = imposterNames;
  els.resultCivilWord.textContent = game.civilWord;
  els.resultImposterWord.textContent = game.mode === "blank" ? "— (pa fjalë)" : game.imposterWord;

  els.pointsList.innerHTML = "";
  if (awarded.length) {
    els.pointsList.classList.remove("hidden");
    awarded.forEach(({ name, gained }) => {
      els.pointsList.appendChild(el("span", "point-chip", `${name} +${gained}`));
    });
  }

  openModal(els.resultModal);
  setTimeout(() => els.playAgain.focus({ preventScroll: true }), 60);

  if (winner === "civil") {
    launchConfetti(["#34d399", "#38bdf8", "#facc15", "#f5f7fb"]);
    playMelody([[523, 0], [659, 0.12], [784, 0.24], [1047, 0.4, 0.4]]);
  } else {
    launchConfetti(["#fb7185", "#e11d48", "#f97316", "#111827"]);
    playMelody([[392, 0, 0.2], [466, 0.18, 0.2], [392, 0.36, 0.2], [587, 0.54, 0.45]], "sawtooth");
  }
  vibrate([80, 60, 80, 60, 200]);
}

function resetToSetup() {
  stopTimer();
  game = null;
  closeModal(els.resultModal);
  showScreen("setup");
}

function quitGame() {
  askConfirm("Dil nga loja?", "Raundi aktual do të ndërpritet dhe nuk do të ruhet.", "Dil", resetToSetup);
}

/* ---------- Statistikat & historiku ---------- */

function renderStats() {
  els.civilWins.textContent = stats.civil;
  els.imposterWins.textContent = stats.imposter;
  els.roundsPlayed.textContent = stats.rounds;
}

function renderLeaderboard() {
  els.leaderboardList.innerHTML = "";
  const rows = Object.entries(playerStats).sort((a, b) => b[1].points - a[1].points || b[1].wins - a[1].wins);

  if (!rows.length) {
    els.leaderboardList.appendChild(el("p", "hint empty", "Ende nuk ka pikë. Luani një raund!"));
  } else {
    const medals = ["🥇", "🥈", "🥉"];
    rows.forEach(([name, data], position) => {
      const row = el("div", "leader-row");
      row.append(
        el("span", "leader-pos", medals[position] || String(position + 1)),
        el("span", "leader-name", name),
        el("small", "", `${data.wins}/${data.games} fitore · ${data.imposterGames}× imposter`),
        el("strong", "", `${data.points} pikë`)
      );
      els.leaderboardList.appendChild(row);
    });
  }

  els.historyList.innerHTML = "";
  if (!history.length) {
    els.historyList.appendChild(el("p", "hint empty", "Asnjë raund i luajtur ende."));
    return;
  }
  history.forEach((item) => {
    const row = el("div", `history-row ${item.winner}`);
    const words = item.imposterWord ? `${item.civilWord} / ${item.imposterWord}` : item.civilWord;
    const date = new Date(item.at).toLocaleString("sq-AL", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
    row.append(
      el("span", "history-icon", themeIcon(item.theme)),
      el("span", "history-words", words),
      el("small", "", `${item.winner === "civil" ? "Fituan civilët" : "Fitoi imposteri"}${item.guessed ? " (e gjeti fjalën)" : ""} · ${item.imposters} · ${date}`)
    );
    els.historyList.appendChild(row);
  });
}

/* ---------- Fjalët e mia ---------- */

function updateCustomCount() {
  const parsed = parseCustomWords(els.customWords.value);
  const lines = els.customWords.value.split(/\r?\n/).filter((line) => line.trim()).length;
  els.customCount.textContent = parsed
    ? `${parsed.pairs.length} fjalë gati për lojë`
    : lines ? "Shto të paktën 2 fjalë." : "Asnjë fjalë – kategoria nuk do të shfaqet.";
}

function saveCustomWords() {
  const hadCategory = Boolean(customCategory);
  customText = els.customWords.value;
  localStorage.setItem(STORAGE.custom, customText);
  customCategory = parseCustomWords(customText);

  if (customCategory && !hadCategory && !allowedThemes.includes(CUSTOM_THEME)) {
    allowedThemes.push(CUSTOM_THEME);
  }
  if (!customCategory) {
    allowedThemes = allowedThemes.filter((theme) => theme !== CUSTOM_THEME);
  }
  saveAllowedThemes();
  renderThemeFilters();
  closeModal(els.customModal);
  showToast(customCategory ? `U ruajtën ${customCategory.pairs.length} fjalë ✓` : "Kategoria personale u hoq");
}

/* ---------- Konfeti ---------- */

function launchConfetti(colors) {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = els.confetti;
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const pieces = Array.from({ length: 170 }, () => ({
    x: window.innerWidth / 2 + (Math.random() - 0.5) * 120,
    y: window.innerHeight * 0.35,
    vx: (Math.random() - 0.5) * 16,
    vy: -Math.random() * 15 - 5,
    size: Math.random() * 8 + 5,
    rotation: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 0.35,
    color: randomItem(colors)
  }));

  const start = performance.now();
  canvas.classList.add("active");

  function frame(now) {
    const elapsed = now - start;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    pieces.forEach((piece) => {
      piece.vy += 0.38;
      piece.vx *= 0.99;
      piece.x += piece.vx;
      piece.y += piece.vy;
      piece.rotation += piece.spin;
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - elapsed / 3200);
      ctx.translate(piece.x, piece.y);
      ctx.rotate(piece.rotation);
      ctx.fillStyle = piece.color;
      ctx.fillRect(-piece.size / 2, -piece.size / 4, piece.size, piece.size / 2);
      ctx.restore();
    });
    if (elapsed < 3200) {
      requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      canvas.classList.remove("active");
    }
  }
  requestAnimationFrame(frame);
}

/* ---------- Ngjarjet ---------- */

$("decreasePlayers").addEventListener("click", () => setPlayerCount(settings.players - 1));
$("increasePlayers").addEventListener("click", () => setPlayerCount(settings.players + 1));
$("decreaseImposters").addEventListener("click", () => setImposterCount(settings.imposters - 1));
$("increaseImposters").addEventListener("click", () => setImposterCount(settings.imposters + 1));

els.playerCount.addEventListener("input", () => {
  const value = Number(els.playerCount.value);
  if (value >= MIN_PLAYERS && value <= MAX_PLAYERS) setPlayerCount(value);
});
els.playerCount.addEventListener("change", () => setPlayerCount(els.playerCount.value));

$("clearNames").addEventListener("click", () => {
  nameInputs().forEach((input) => {
    input.value = "";
  });
  savedNames = [];
  writeJSON(STORAGE.names, savedNames);
  showToast("Emrat u pastruan");
});

$("shuffleNames").addEventListener("click", () => {
  const names = shuffle(getPlayerNames(false));
  nameInputs().forEach((input, index) => {
    input.value = names[index];
  });
  saveNames();
  playTone(500, 0.06);
});

bindSegments("modeChoices", "mode", "mode");
bindSegments("timerChoices", "time", "time", Number);
bindSegments("voteChoices", "vote", "vote");

els.showThemeToggle.addEventListener("change", () => {
  settings.showTheme = els.showThemeToggle.checked;
  saveSettings();
});
els.lastChanceToggle.addEventListener("change", () => {
  settings.lastChance = els.lastChanceToggle.checked;
  saveSettings();
});

els.soundToggle.addEventListener("click", () => {
  settings.sound = !settings.sound;
  saveSettings();
  renderSettings();
  playTone(660, 0.08);
});
els.themeToggle.addEventListener("click", () => applyColorTheme(colorTheme === "dark" ? "light" : "dark"));

$("selectAllThemes").addEventListener("click", () => setAllThemeFilters(true));
$("clearAllThemes").addEventListener("click", () => setAllThemeFilters(false));

$("rulesButton").addEventListener("click", () => openModal(els.rulesModal));
$("leaderboardButton").addEventListener("click", () => {
  renderLeaderboard();
  openModal(els.leaderboardModal);
});
$("customWordsButton").addEventListener("click", () => {
  els.customWords.value = customText;
  updateCustomCount();
  openModal(els.customModal);
  setTimeout(() => els.customWords.focus(), 60);
});
els.customWords.addEventListener("input", updateCustomCount);
$("saveCustomWords").addEventListener("click", saveCustomWords);

els.resetStats.addEventListener("click", () => {
  askConfirm("Fshi statistikat?", "Pikët, fitoret dhe historiku do të fshihen përgjithmonë.", "Fshi", () => {
    stats = { civil: 0, imposter: 0, rounds: 0 };
    playerStats = {};
    history = [];
    writeJSON(STORAGE.stats, stats);
    writeJSON(STORAGE.players, playerStats);
    writeJSON(STORAGE.history, history);
    renderStats();
    renderLeaderboard();
    showToast("Statistikat u fshinë");
  });
});

document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => closeModal(button.closest(".modal-backdrop")));
});
document.querySelectorAll("[data-quit]").forEach((button) => button.addEventListener("click", quitGame));

[els.rulesModal, els.leaderboardModal, els.customModal, els.confirmModal].forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal(modal);
  });
});

els.confirmYes.addEventListener("click", () => {
  const action = confirmAction;
  confirmAction = null;
  closeModal(els.confirmModal);
  action?.();
});
els.confirmNo.addEventListener("click", () => {
  confirmAction = null;
  closeModal(els.confirmModal);
});

els.startGame.addEventListener("click", startGame);
els.revealWord.addEventListener("click", revealWord);
els.flipCard.addEventListener("click", revealWord);
els.nextPlayer.addEventListener("click", nextPlayer);

els.pauseTimer.addEventListener("click", togglePause);
els.addTime.addEventListener("click", addThirtySeconds);
els.goToVote.addEventListener("click", goToVote);

els.voteCoverButton.addEventListener("click", () => {
  game.vote.covered = false;
  renderVote();
});
els.backToDiscussion.addEventListener("click", () => {
  showScreen("discussion");
  if (!game.timer.ended) startTimer();
});
els.skipVote.addEventListener("click", skipVote);

els.guessRight.addEventListener("click", () => endGame("imposter", game.lastEliminated));
els.guessWrong.addEventListener("click", () => endGame("civil", null, `${game.players[game.lastEliminated].name} nuk e gjeti fjalën.`));
els.continueRound.addEventListener("click", continueAfterElimination);
els.closeResult.addEventListener("click", resetToSetup);
els.playAgain.addEventListener("click", startGame);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const open = [els.confirmModal, els.customModal, els.leaderboardModal, els.rulesModal].find(
      (modal) => !modal.classList.contains("hidden")
    );
    if (open) {
      closeModal(open);
      if (open === els.confirmModal) confirmAction = null;
    }
    return;
  }

  const typing = ["INPUT", "TEXTAREA", "BUTTON", "SELECT"].includes(event.target.tagName);
  if (typing || !game) return;
  if (document.querySelector(".modal-backdrop:not(.hidden)")) return;

  if ((event.key === " " || event.key === "Enter") && screens.reveal.classList.contains("active")) {
    event.preventDefault();
    if (game.revealed) nextPlayer();
    else revealWord();
  }
});

window.addEventListener("beforeunload", (event) => {
  if (game && !game.finished) {
    event.preventDefault();
    event.returnValue = "";
  }
});

/* ---------- Nisja ---------- */

applyColorTheme(colorTheme);
els.playerCount.value = settings.players;
settings.imposters = clamp(settings.imposters, 1, maxImposters(settings.players));
renderPlayerNameInputs();
renderImposterControl();
renderSettings();
renderThemeFilters();
renderStats();
document.body.dataset.screen = "setup";

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

const totalPairs = allCategories().reduce((sum, category) => sum + category.pairs.length, 0);
console.info(`Imposteri Shqip u ngarkua me ${totalPairs} çifte fjalësh.`);
