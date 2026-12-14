/* Economía de Isla Éter. No depende del DOM ni del reloj del navegador. */
(function (root) {
  'use strict';
  const producers = [
    ['Brote mágico', 10, 0.5],
    ['Molino de viento', 100, 3],
    ['Mina de cristal', 1000, 20],
    ['Observatorio', 10000, 150],
    ['Portal astral', 100000, 1000],
    ['Templo solar', 1000000, 6500]
  ];
  const upgrades = [
    ['Tacto de luz', 25, 'click', 2],
    ['Pulso de cuarzo', 150, 'click', 3],
    ['Viento favorable', 650, 'auto', 2],
    ['Vínculo de éter', 2000, 'share', .05],
    ['Toque estelar', 4000, 'click', 4],
    ['Corriente celeste', 25000, 'auto', 1.5],
    ['Resonancia', 120000, 'share', .05],
    ['Aurora', 600000, 'all', 1.5],
    ['Eco lunar', 4000000, 'share', .05],
    ['Supernova', 18000000, 'all', 1.5],
    ['Alma de la isla', 50000000, 'share', .05],
    ['Corazón del sol', 100000000, 'all', 1.5]
  ];
  const goals = [
    ['Despierta la isla', 100],
    ['Reúne los cristales', 5000],
    ['Restaura la torre', 250000],
    ['Carga la lente', 25000000],
    ['Enciende el faro', 1e9]
  ];
  const finish = goals[goals.length - 1][1];
  const offlineLimit = 8 * 3600;
  function newGame(now = Date.now()) {
    return {
      version: 1, savedAt: now, balance: 0, total: 0, elapsed: 0, clicks: 0, comets: 0,
      counts: producers.map(() => 0), upgrades: upgrades.map(() => false),
      boost: 0, cycles: 0, best: 0, won: false, winTime: 0, badges: [],
      sound: true, motion: true, nextComet: 35, cometLife: 0
    };
  }
  function price(i, n) {
    return Math.ceil(producers[i][1] * 1.28 ** n);
  }
  function quote(s, i, qty = 1) {
    let cost = 0, amount = 0;
    const max = qty === 'max';
    const target = max ? 1000 : qty === 10 ? 10 : 1;
    while (amount < target) {
      const current = price(i, s.counts[i] + amount);
      if (max && amount > 0 && cost + current > s.balance) break;
      cost += current;
      amount++;
    }
    return {cost, amount};
  }
  function buy(s, i, qty = 1) {
    if (!Number.isInteger(i) || !producers[i] || ![1, 10, 'max'].includes(qty)) return false;
    const {cost, amount} = quote(s, i, qty);
    if (s.balance < cost) return false;
    s.balance -= cost;
    s.counts[i] += amount;
    return true;
  }
  function upgrade(s, i) {
    if (!Number.isInteger(i) || !upgrades[i] || s.upgrades[i] || s.balance < upgrades[i][1]) return false;
    s.balance -= upgrades[i][1];
    s.upgrades[i] = true;
    return true;
  }
  function rates(s) {
    let base = 0, manual = 1, machine = 1, share = 0, all = 1 + .5 * s.cycles;
    for (let i = 0; i < producers.length; i++) base += producers[i][2] * s.counts[i];
    for (let i = 0; i < upgrades.length; i++) {
      if (!s.upgrades[i]) continue;
      const [, , kind, value] = upgrades[i];
      if (kind === 'click') manual *= value;
      if (kind === 'auto') machine *= value;
      if (kind === 'share') share += value;
      if (kind === 'all') all *= value;
    }
    const multi = all * (s.boost > 0 ? 3 : 1);
    const auto = base * machine * multi;
    return {auto, click: manual * multi + auto * share, unit: machine * multi};
  }
  function credit(s, value, time = s.elapsed) {
    s.total += value;
    s.balance += value;
    if (!s.won && s.total >= finish) {
      s.won = true;
      s.winTime = time;
      if (!s.best || time < s.best) s.best = time;
    }
    return value;
  }
  function tap(s) {
    s.clicks++;
    return credit(s, rates(s).click);
  }
  function comet(s) {
    s.boost = 12;
    s.comets++;
    s.cometLife = 0;
  }
  function advance(s, seconds) {
    if (!Number.isFinite(seconds) || seconds <= 0) return 0;
    // Divide el intervalo en el instante en que termina el cometa.
    const boosted = Math.min(s.boost, seconds);
    const normal = rates(s).auto / (s.boost > 0 ? 3 : 1);
    const value = normal * (seconds + 2 * boosted);
    let at = s.elapsed + seconds;
    if (!s.won && value > 0 && s.total + value >= finish) {
      const required = (finish - s.total) / normal;
      at = s.elapsed + (required <= boosted * 3 ? required / 3 : required - boosted * 2);
    }
    s.elapsed += seconds;
    s.boost -= boosted;
    return credit(s, value, at);
  }
  function rebirth(s) {
    if (!s.won) return null;
    const next = newGame();
    next.cycles = s.cycles + 1;
    next.best = s.best;
    next.sound = s.sound;
    next.motion = s.motion;
    next.badges = s.badges.slice();
    return next;
  }
  function restore(input) {
    if (!input || input.version !== 1 || !Array.isArray(input.counts) ||
      input.counts.length !== producers.length || !Array.isArray(input.upgrades) ||
      input.upgrades.length !== upgrades.length) throw Error('Partida incompatible');
    const s = newGame();
    for (const key of ['savedAt', 'balance', 'total', 'elapsed', 'clicks', 'comets',
      'boost', 'cycles', 'best', 'winTime', 'nextComet', 'cometLife']) {
      const v = input[key];
      if (!Number.isFinite(v) || v < 0 || v > 1e100) throw Error('Partida dañada');
      s[key] = v;
    }
    if (s.total < s.balance || s.boost > 12 || s.cycles > 1e7 || s.nextComet > 60 ||
        s.cometLife > 18 || !Number.isInteger(s.cycles) ||
        input.counts.some(n => !Number.isInteger(n) || n < 0 || n > 1000) ||
        input.upgrades.some(v => typeof v !== 'boolean')) throw Error('Datos inválidos');
    s.counts = input.counts.slice();
    s.upgrades = input.upgrades.slice();
    s.won = s.total >= finish;
    s.badges = Array.isArray(input.badges) ? input.badges.filter(Number.isInteger) : [];
    s.motion = input.motion !== false;
    s.sound = input.sound !== false;
    return s;
  }
  const api = {newGame, restore, producers, upgrades, goals, finish, offlineLimit,
    price, quote, buy, upgrade, rates, tap, comet, advance, rebirth};
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Isla = api;
})(globalThis);
