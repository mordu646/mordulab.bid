{
const $ = id => document.getElementById(id);
const spr = () => document.documentElement.lang === 'de' ? 'de' : 'en';
const T = (de, en) => spr() === 'de' ? de : en;
const el = (tag, attr = {}, ...kinder) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attr)) k === 'class' ? e.className = v : e.setAttribute(k, v);
  e.append(...kinder);
  return e;
};
const coprSeite = p => 'https://copr.fedorainfracloud.org/coprs/mordu/' + p.copr + '/';

/* Die Projekte stehen als Karten in index.html */
const PROJEKTE = [...document.querySelectorAll('.projekt')].map(karte => {
  const je = (wahl, was) => Object.fromEntries(['de', 'en'].map(l => [l, was(karte.querySelector(`${wahl}[lang=${l}]`))]));
  return {
    karte, taste: karte.dataset.taste, copr: karte.dataset.copr,
    name: karte.querySelector('h3 a').textContent,
    bild: karte.querySelector('img').getAttribute('src'),
    link: je('h3 a', a => a.href), text: je('p', p => p.textContent),
  };
});

/* Logo aus einzelnen Pixeln */
const BUCHSTABEN = {
  M: ['1...1', '11.11', '1.1.1', '1.1.1', '1...1', '1...1', '1...1'],
  O: ['.111.', '1...1', '1...1', '1...1', '1...1', '1...1', '.111.'],
  R: ['1111.', '1...1', '1...1', '1111.', '1.1..', '1..1.', '1...1'],
  D: ['1111.', '1...1', '1...1', '1...1', '1...1', '1...1', '1111.'],
  U: ['1...1', '1...1', '1...1', '1...1', '1...1', '1...1', '.111.'],
};
$('logo').innerHTML = '<svg viewBox="0 0 318 76" aria-hidden="true">' + [...'MORDU'].map((b, i) =>
  BUCHSTABEN[b].map((z, y) => [...z].map((p, x) => p === '1'
    ? `<rect x="${i * 66 + x * 11}" y="${y * 11}" width="10" height="10"/>` : '').join('')).join('')).join('') + '</svg>';

/* Terminal */
const fenster = auf => $('gnome').classList.toggle('geschlossen', !auf);
const zeile = (befehl, ...inhalt) => {
  fenster(true);
  if (befehl) $('ausgabe').append(el('div', { class: 'cmd' }, befehl));
  if (inhalt.length) $('ausgabe').append(el('div', { class: 'aus' }, ...inhalt));
  while ($('ausgabe').children.length > 40) $('ausgabe').firstChild.remove();
  $('schirm').scrollTop = $('schirm').scrollHeight;
};
const druecke = taste => document.querySelectorAll('#touchbar button')
  .forEach(b => b.setAttribute('aria-pressed', b.dataset.t === taste));

const begruessung = () => {
  $('ausgabe').replaceChildren();
  druecke('');
  zeile('whoami', el('b', {}, 'mordu'), T(
    '\nFedora-Tools, Touch Bars und Retro-LAN-Partys.\n\nDrück eine Taste in der Touch Bar oder tippe help.',
    '\nFedora tools, Touch Bars and retro LAN parties.\n\nPress a key on the Touch Bar or type help.'));
};
const zeige = (p, befehl) => {
  druecke(p.taste);
  const links = [el('a', { href: p.link[spr()] }, 'GitHub')];
  if (p.copr) links.push(el('a', { href: coprSeite(p) }, 'COPR'));
  zeile(befehl || (p.copr ? 'dnf info ' + p.copr : 'open ' + p.taste),
    el('b', {}, p.name), '\n' + p.text[spr()] + '\n', ...links);
};
const finde = s => PROJEKTE.find(p => [p.taste, p.copr, p.name].some(n => n && n.toLowerCase() === s));

const befehle = {
  help: c => zeile(c, T(
    'ls            Projekte auflisten\nopen disk     ein Projekt zeigen\nroll          einen d20 würfeln\nabout         über mich ausdrucken\nfastfetch     das Gerät zeigen\nclear         aufräumen',
    'ls            list the projects\nopen disk     show a project\nroll          roll a d20\nabout         print my about page\nfastfetch     show the machine\nclear         tidy up')),
  ls: c => zeile(c, PROJEKTE.map(p => p.taste).join('\n')),
  about: c => { zeile(c, T('Drucke auf dem Nadeldrucker ...', 'Printing on the dot matrix printer ...')); $('ueber').scrollIntoView(); drucke() },
  powershell: c => zeile(c, 'PS /home/mordu> ' + T('Endlich zu Hause.', 'Home at last.')),
  pwsh: c => befehle.powershell(c),
  fastfetch: c => zeile(c, el('b', {}, 'mordu@mordulab'), '\nOS      Fedora Linux 45 (Workstation)\nHost    MacBook Pro A2251\nDE      GNOME\nInput   Touch Bar, d20'),
  whoami: c => zeile(c, 'mordu'),
  clear: () => { $('ausgabe').replaceChildren(); druecke('') },
  roll: c => wuerfeln(c),
  exit: c => zeile(c, T('Hier geht niemand vor Sonnenaufgang.', 'Nobody leaves before sunrise.')),
};
$('eingabe').addEventListener('submit', e => {
  e.preventDefault();
  const roh = $('befehl').value.trim(), c = roh.toLowerCase();
  $('befehl').value = '';
  if (!c) return;
  const p = finde(c.replace(/^(open|dnf info|(sudo )?dnf install)\s+/, ''));
  if (p) zeige(p, roh);
  else if (/^roll\b|^d20$/.test(c)) befehle.roll(roh);
  else if (Object.hasOwn(befehle, c)) befehle[c](roh);
  else if (/^sudo\b/.test(c)) zeile(roh, T('mordu steht nicht in der sudoers-Datei. Der Vorfall wird gemeldet.', 'mordu is not in the sudoers file. This incident will be reported.'));
  else zeile(roh, T('Befehl nicht gefunden. help zeigt, was geht.', 'Command not found. help shows what works.'));
});
$('schirm').addEventListener('click', e => {
  if (!e.target.closest('a,input') && !String(getSelection())) $('befehl').focus({ preventScroll: true });
});

/* d20: würfelt immer eine 1 */
const P = { o: [0, -106], ro: [92, -53], ru: [92, 53], u: [0, 106], lu: [-92, 53], lo: [-92, -53], a: [0, -58], b: [52, 32], c: [-52, 32] };
$('flaechen').innerHTML = [['a b c', '#f0643f'], ['a o lo', '#ffc46b'], ['a o ro', '#ff9f4d'], ['a lo c', '#ff8b4a'], ['a ro b', '#d94a5c'],
  ['c lo lu', '#e2583f'], ['b ro ru', '#8f3a9e'], ['c lu u', '#b03a56'], ['b ru u', '#5f34b8'], ['b c u', '#a53a7a']]
  .map(([k, f]) => `<polygon points="${k.split(' ').map(x => P[x]).join(' ')}" fill="${f}" stroke="#ffffff40"/>`).join('');
let wuerfe = 0, rollt = false;
const SPRUECHE = [
  ['Natürliche 1.', 'Natural 1.'],
  ['Schon wieder eine 1.', 'Another 1.'],
  ['Der Würfel ist fair. Ehrlich.', 'The die is fair. Honest.'],
  ['Eine 1. Dein Schwert zerbricht.', 'A 1. Your sword breaks.'],
  ['1. Der Spielleiter grinst.', '1. The game master grins.'],
];
const spruch = () => $('spruch').textContent = wuerfe
  ? T(...SPRUECHE[(wuerfe - 1) % SPRUECHE.length]) : T('Würfel mal.', 'Give it a roll.');
const wuerfelName = () => $('w20').setAttribute('aria-label', $('zahl').textContent + T(', d20 würfeln', ', roll the d20'));
const wuerfeln = befehl => {
  if (rollt) return;
  rollt = true;
  druecke('d20');
  $('w20').classList.add('rollt');
  const flackern = setInterval(() => $('zahl').textContent = 2 + Math.floor(Math.random() * 19), 80);
  setTimeout(() => {
    clearInterval(flackern);
    $('zahl').textContent = 1;
    $('w20').classList.remove('rollt');
    wuerfe++; rollt = false;
    wuerfelName();
    spruch();
    zeile(befehl || 'roll 1d20', el('b', {}, '1'), T(`\nWurf ${wuerfe}, Durchschnitt 1,0`, `\nRoll ${wuerfe}, average 1.0`));
  }, 900);
};
$('w20').addEventListener('click', () => wuerfeln());

/* Touch Bar und Tastatur */
for (const t of ['esc', ...PROJEKTE.map(p => p.taste), 'd20']) {
  const b = el('button', { type: 'button', 'data-t': t, 'aria-pressed': 'false' }, t);
  b.addEventListener('click', () => t === 'esc' ? begruessung() : t === 'd20' ? wuerfeln() : zeige(finde(t)));
  $('touchbar').append(b);
}
$('tasten').innerHTML = ['QWERTYUIOP[]', "ASDFGHJKL;'", 'ZXCVBNM,./']
  .map(r => '<div>' + '<span class="g"></span>' + [...r].map(z => `<span>${z}</span>`).join('') + '<span class="g"></span></div>').join('');

/* Nadeldrucker: druckt beim ersten Hinscrollen und auf Knopfdruck */
const drucke = () => {
  const d = $('drucker').classList;
  d.remove('druckt');
  void $('drucker').offsetWidth;
  d.add('druckt');
};
$('drucken').addEventListener('click', drucke);
const ersterBlick = new IntersectionObserver(e => {
  if (e[0].isIntersecting) { ersterBlick.disconnect(); drucke() }
});
ersterBlick.observe($('drucker'));

/* GNOME: Uhr, Arbeitsflächen und Dock */
const uhr = () => {
  const d = new Date(), l = spr();
  $('uhr').textContent = d.toLocaleDateString(l, { day: 'numeric', month: 'short' }) + '  ' + d.toLocaleTimeString(l, { hour: '2-digit', minute: '2-digit' });
};
setInterval(uhr, 5000);
$('aktivitaeten').addEventListener('click', () => fenster($('gnome').classList.contains('geschlossen')));
$('zu').addEventListener('click', () => fenster(false));
const TERMINAL = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="3" y="6" width="42" height="36" rx="7" fill="#d5d8dc"/><rect x="6" y="9" width="36" height="28" rx="4" fill="#1b2230"/><path fill="none" stroke="#fff" stroke-width="3" d="m12 17 6 5-6 5M21 29h9"/></svg>';

/* Knöpfe zum Kopieren der Installationsbefehle */
for (const p of PROJEKTE.filter(p => p.copr)) {
  const code = p.karte.querySelector('code');
  const k = el('button', { type: 'button', class: 'kopieren', 'data-name': p.name });
  k.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(code.innerText); k.textContent = T('Kopiert', 'Copied') }
    catch { getSelection().selectAllChildren(code); k.textContent = T('Markiert', 'Selected') }
    setTimeout(kopierText, 1800);
  });
  code.after(k);
}
const kopierText = () => document.querySelectorAll('.kopieren').forEach(k => {
  k.textContent = T('Kopieren', 'Copy');
  k.setAttribute('aria-label', T('Kopieren: Installation von ', 'Copy: install commands for ') + k.dataset.name);
});

const dash = (name, bild, los) => {
  const b = el('button', { type: 'button', 'aria-label': name, title: name });
  b.innerHTML = bild;
  b.addEventListener('click', los);
  $('dash').append(b);
};
dash('Terminal', TERMINAL, () => fenster(true));
for (const p of PROJEKTE) dash(p.name, `<img src="${p.bild}" alt="">`, () => zeige(p));

/* Navigation: ganz oben durchsichtig, beim Scrollen mit dunklem Grund */
const navi = () => document.querySelector('nav').classList.toggle('oben', scrollY < 8);
addEventListener('scroll', navi, { passive: true });
navi();

/* Sprache */
const alles = () => { kopierText(); wuerfelName(); begruessung(); spruch(); uhr() };
$('sprache').addEventListener('click', () => {
  document.documentElement.lang = T('en', 'de');
  try { localStorage.setItem('sprache', spr()) } catch {}
  alles();
});
alles();

/* Nachtfalter: flattern umher und folgen dem Mauszeiger wie einer Lampe */
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
const buehne = $('oben'), cv = $('falter'), cx = cv.getContext('2d');
const BILDER = [
  ['1.....1', '11...11', '.11211.', '..121..', '.11211.', '.1...1.'],
  ['.......', '..1.1..', '..121..', '..121..', '..121..', '...2...'],
];
const FARBEN = ['#f4efe4', '#ffcf8c', '#b9cbe2'];
const falter = Array.from({ length: innerWidth < 700 ? 9 : 18 }, (_, i) => ({
  x: Math.random() * innerWidth, y: 60 + Math.random() * 520, vx: 0, vy: 0,
  g: 2 + i % 3 * .5, f: FARBEN[i % 3], w: Math.random() * 6.3, r: 30 + Math.random() * 90,
}));
let maus = null, sichtbar = true, laeuft = false, pause = false;
const masse = () => {
  const d = Math.min(devicePixelRatio || 1, 2);
  cv.width = buehne.clientWidth * d; cv.height = buehne.clientHeight * d;
  cx.setTransform(d, 0, 0, d, 0, 0);
};
const male = t => {
  const B = buehne.clientWidth, H = buehne.clientHeight;
  cx.clearRect(0, 0, B, H);
  falter.forEach((m, i) => {
    m.w += .02 + i % 5 * .004;
    // Ohne Maus zieht jeder Falter seine eigene Bahn, mit Maus kreisen sie um den Zeiger
    const zx = maus ? maus.x + Math.cos(m.w * 1.7 + i) * m.r : B * (.5 + .47 * Math.sin(m.w * .23 + i * 1.9));
    const zy = maus ? maus.y + Math.sin(m.w * 2.1 + i) * m.r * .8 : H * (.42 + .36 * Math.cos(m.w * .31 + i * 2.6));
    const k = maus ? .0022 : .0007;
    m.vx = (m.vx + (zx - m.x) * k + (Math.random() - .5) * .5) * .95;
    m.vy = (m.vy + (zy - m.y) * k + (Math.random() - .5) * .5) * .95;
    m.x += m.vx; m.y += m.vy;
    const bild = BILDER[Math.floor(t / 90 + i) % 2];
    bild.forEach((z, y) => [...z].forEach((p, x) => {
      if (p === '.') return;
      cx.fillStyle = p === '2' ? '#7a5a3a' : m.f;
      cx.fillRect(Math.round(m.x) + (x - 3.5) * m.g, Math.round(m.y) + (y - 3) * m.g, m.g, m.g);
    }));
  });
};
const schleife = t => {
  if (!sichtbar || pause) { laeuft = false; return }
  male(t);
  requestAnimationFrame(schleife);
};
const start = () => { if (!laeuft && !ruhig && !pause) { laeuft = true; requestAnimationFrame(schleife) } };
if (!ruhig) {
  const groesse = new ResizeObserver(masse); groesse.observe(buehne);
  const blick = new IntersectionObserver(e => { sichtbar = e[0].isIntersecting; if (sichtbar) start() }); blick.observe(buehne);
  const folge = e => { const r = buehne.getBoundingClientRect(); maus = { x: e.clientX - r.left, y: e.clientY - r.top } };
  buehne.addEventListener('pointermove', folge);
  buehne.addEventListener('pointerdown', folge);
  buehne.addEventListener('pointerleave', () => maus = null);

  /* Falter und Lichtschein lassen sich anhalten, die Wahl bleibt gespeichert */
  const halte = an => {
    pause = an;
    document.documentElement.classList.toggle('pause', an);
    $('bewegung').setAttribute('aria-pressed', an);
    if (!an) start();
  };
  $('bewegung').hidden = false;
  try { halte(localStorage.getItem('pause') === '1') } catch {}
  $('bewegung').addEventListener('click', () => {
    halte(!pause);
    try { localStorage.setItem('pause', pause ? '1' : '0') } catch {}
  });
}

/* Das MacBook klappt zu, während es oben aus dem Bild wandert, und beim Zurückscrollen wieder auf */
if (!ruhig) {
  const laptop = document.querySelector('.laptop'), deckel = laptop.querySelector('.deckel');
  const leiste = document.querySelector('nav');
  let anteil = 0, geplant = false;
  const klappe = () => {
    geplant = false;
    const kasten = laptop.getBoundingClientRect(), h = deckel.offsetHeight, unten = kasten.height - h - 9;
    const scharnier = kasten.top + h, ende = leiste.offsetHeight + 24;
    // Beginnt erst, wenn ein Drittel des Deckels weg und die Tastatur ganz im Bild ist
    const beginn = Math.max(ende + 120, Math.min(leiste.offsetHeight + h * .65, innerHeight - unten - 20));
    const neu = pause ? 0 : Math.min(1, Math.max(0, (beginn - scharnier) / (beginn - ende)));
    if (neu === anteil) return;
    anteil = neu;
    // Zugeklappt deckt der Deckel das Unterteil genau ab: vorn so breit wie das Gehäuse, unten bis zur Vorderkante
    const breiter = kasten.width / deckel.offsetWidth;
    const neigung = Math.asin(Math.min(1, unten / (h * breiter)));
    const fern = h * Math.cos(neigung) * breiter / (breiter - 1);
    const winkel = anteil * (90 + neigung * 180 / Math.PI);
    deckel.style.transform = anteil ? `perspective(${1800 + (fern - 1800) * anteil}px) rotateX(${-winkel}deg)` : '';
    deckel.style.setProperty('--dunkel', Math.min(.85, winkel / 90));
    if (anteil) deckel.classList.add('klappt');
    deckel.classList.toggle('zu', winkel > 90);
  };
  const plane = () => { if (!geplant) { geplant = true; requestAnimationFrame(klappe) } };
  addEventListener('scroll', plane, { passive: true });
  addEventListener('resize', plane);
  $('bewegung').addEventListener('click', plane);
  // Wer mit der Tastatur zurück ins MacBook springt, bekommt es aufgeklappt zu sehen
  laptop.addEventListener('focusin', e => {
    if (anteil && e.target.matches(':focus-visible')) laptop.scrollIntoView({ block: innerHeight > laptop.offsetHeight + 80 ? 'center' : 'end' });
  });
  klappe();
}
}
