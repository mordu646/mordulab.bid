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
const wort = w => typeof w === 'object' ? w[spr()] : w;
const coprSeite = p => 'https://copr.fedorainfracloud.org/coprs/mordu/' + p.copr + '/';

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

/* Projektliste */
const SCHILD = '<svg viewBox="0 0 72 72" aria-hidden="true"><path fill="#24405f" d="M36 5 62 14v20c0 17-11 28-26 34C21 62 10 51 10 34V14z"/><path fill="#5aa2f5" d="M36 5v63C21 62 10 51 10 34V14z"/><path fill="none" stroke="#f4efe4" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="m25 36 8 8 15-17"/></svg>';
const liste = () => $('liste').replaceChildren(...PROJEKTE.map(p => {
  const titel = el('h3', {}, el('a', { href: p.link[spr()] }, p.name));
  if (p.status) titel.append(el('small', {}, wort(p.status)));
  const zeileP = el('div', { class: 'projekt' });
  if (p.bild) zeileP.append(el('img', { src: p.bild, alt: '', width: 72, height: 72 }));
  else zeileP.insertAdjacentHTML('beforeend', SCHILD);
  zeileP.append(el('div', {}, titel, el('p', {}, p.text[spr()])));
  if (p.copr) {
    const code = `sudo dnf copr enable mordu/${p.copr}\nsudo dnf install ${p.copr}`;
    const c = el('code', {});
    code.split('\n').forEach((z, i) => c.append(...(i ? [el('br')] : []), z));
    const k = el('button', { type: 'button', 'aria-label': T('Installation kopieren: ', 'Copy install commands: ') + p.name }, T('Kopieren', 'Copy'));
    k.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(code); k.textContent = T('Kopiert', 'Copied') }
      catch { getSelection().selectAllChildren(c); k.textContent = T('Markiert', 'Selected') }
      setTimeout(() => k.textContent = T('Kopieren', 'Copy'), 1800);
    });
    zeileP.append(el('div', { class: 'kopie' }, c, k));
  } else zeileP.append(el('div', {}, el('a', { class: 'quelle', href: p.link[spr()] + T('#installation', '#install') }, T('Installation aus dem Quellcode', 'Install from source'))));
  return zeileP;
}));

const dash = (name, bild, los) => {
  const b = el('button', { type: 'button', 'aria-label': name, title: name });
  b.innerHTML = bild;
  b.addEventListener('click', los);
  $('dash').append(b);
};
dash('Terminal', TERMINAL, () => fenster(true));
for (const p of PROJEKTE) dash(p.name, p.bild ? `<img src="${p.bild}" alt="">` : SCHILD, () => zeige(p));

/* Navigation: ganz oben durchsichtig, beim Scrollen mit dunklem Grund */
const navi = () => document.querySelector('nav').classList.toggle('oben', scrollY < 8);
addEventListener('scroll', navi, { passive: true });
navi();

/* Sprache */
const alles = () => { liste(); begruessung(); spruch(); uhr() };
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
let maus = null, sichtbar = true, laeuft = false;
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
  if (!sichtbar) { laeuft = false; return }
  male(t);
  requestAnimationFrame(schleife);
};
const start = () => { if (!laeuft && !ruhig) { laeuft = true; requestAnimationFrame(schleife) } };
if (!ruhig) {
  const groesse = new ResizeObserver(masse); groesse.observe(buehne);
  const blick = new IntersectionObserver(e => { sichtbar = e[0].isIntersecting; if (sichtbar) start() }); blick.observe(buehne);
  const folge = e => { const r = buehne.getBoundingClientRect(); maus = { x: e.clientX - r.left, y: e.clientY - r.top } };
  buehne.addEventListener('pointermove', folge);
  buehne.addEventListener('pointerdown', folge);
  buehne.addEventListener('pointerleave', () => maus = null);
}
}
