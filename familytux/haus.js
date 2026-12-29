{
const $ = id => document.getElementById(id), alle = (s, w = document) => [...w.querySelectorAll(s)];
const wurzel = document.documentElement;
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
const merke = (k, v) => { try { localStorage.setItem(k, v) } catch {} };
const t = paar => paar[wurzel.lang === 'de' ? 0 : 1];
const neuzeichnen = []; // läuft bei jedem Sprachwechsel

const huepf = el => { el.classList.remove('huepf'); el.getBoundingClientRect(); el.classList.add('huepf') };

/* ---------- Das Haus ---------- */
const haus = $('haus');
const GESICHT = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#241f31"/><circle cx="${x}" cy="${y + r * .35}" r="${r * .62}" fill="#fff"/><path d="M${x - r * .3} ${y + r * .1}h${r * .6}l${-r * .3} ${r * .4}z" fill="#f8c53a"/>`;
alle('.pc', haus).forEach(g => {
  const { x, y, b, h } = Object.fromEntries(Object.entries(g.dataset).map(([k, v]) => [k, +v]));
  const mx = x + b / 2, my = y + h / 2, aus = g.classList.contains('aus');
  const flaeche = f => `<path d="M${x} ${y}h${b}v${h}h${-b}z" fill="${f}"/>`;
  const balken = f => `<path d="M${x + 10} ${my + 3}h${b - 20}v7h${20 - b}z" fill="#ffffff40"/><path class="fuellt" d="M${x + 10} ${my + 3}h${b - 20}v7h${20 - b}z" fill="${f}"/>`;
  const raum = g.closest('.raum').dataset.raum;
  const spiel = (gx, gy, k) => `<path d="M${gx} ${gy}h${b * k}v${h * k}h${-b * k}z" fill="#72cbf3"/><path d="M${gx} ${gy + h * k * .72}h${b * k}v${h * k * .28}h${-b * k}z" fill="#58b14a"/>${GESICHT(gx + b * k * .35, gy + h * k * .56, 6 * k)}`;
  const ruhe = raum === 'kind' ? spiel(x, y, 1)
    : raum === 'platz' ? flaeche('#fafafa') + [[6, 6], [40, 6], [6, 25], [40, 25]].map(([a, c], i) => `<path d="M${x + a} ${y + c}h28v15h-28z" ${i === 2 ? 'class="s-kachel"' : i === 3 ? 'class="w-kachel"' : 'fill="#2ec27e"'}/>`).join('')
    : flaeche('#3d6fb5') + `<circle cx="${mx + 14}" cy="${y + 15}" r="7" fill="#ffd27a"/><path d="M${x} ${y + h}l22-20 16 12 14-10 22 18z" fill="#274b80"/>`;
  const bild = (n, s) => `<g class="bild b-${n}">${s}</g>`;
  const mit = r => r.includes(raum);
  const laedt = flaeche('#5e3aa8') + `<path d="M${mx} ${y + 8}v13m-6-6 6 6 6-6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` + balken('#57e389');
  const sichert = flaeche('#1a7f5a') + `<path d="M${mx - 13} ${y + 8}h9l3 4h14v12h-26z" fill="#fff"/>` + balken('#f8e45c');
  g.innerHTML = `<path d="M${mx - 5} ${y + h}h10v8h-10zM${mx - 16} ${y + h + 7}h32v4h-32z" fill="#3d3548"/><rect x="${x - 4}" y="${y - 4}" width="${b + 8}" height="${h + 8}" rx="5" fill="#241f31"/>` + (aus ? `<g class="w w-aus">${flaeche('#0d0b12')}<path d="M${x} ${y}h26l-26 30z" fill="#ffffff12"/><path d="M${mx - 6} ${my - 5}a8.500 8.500 0 1 0 12 0M${mx} ${my - 10}v9" fill="none" stroke="#8a8396" stroke-width="2.600" stroke-linecap="round"/></g>`
    + `<g class="w w-an">${ruhe}</g><g class="w w-updates">${laedt}</g><g class="w w-sichern">${sichert}</g>`
    + `<g class="w-fehlt"><circle cx="${x}" cy="${y}" r="12" fill="#e01b24"/><path d="M${x} ${y - 6}v7M${x} ${y + 5.500}v.1" stroke="#fff" stroke-width="3.200" stroke-linecap="round"/></g>`
    + `<g class="w-wartet"><circle cx="${x + b}" cy="${y}" r="12" fill="#ff7800"/><path d="M${x + b} ${y - 6}v6l4 3" fill="none" stroke="#241f31" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></g>` :
    bild('ruhe', ruhe)
    + bild('updates', laedt)
    + bild('anruf', (raum === 'platz' ? '' : ruhe) + (mit(['platz', 'kind', 'wohn']) ? `<g class="ruf-${raum}">${flaeche(raum === 'platz' ? '#8fd0f5' : '#f7a14a')}<g class="klingelt">${GESICHT(mx, my, 15)}</g></g>` : ''))
    + bild('zeit', raum === 'kind' ? flaeche('#241f31') + `<rect x="${mx - 9}" y="${my - 3}" width="18" height="14" rx="3" fill="#ffb454"/><path d="M${mx - 5} ${my - 3}v-4a5 5 0 0 1 10 0v4" fill="none" stroke="#ffb454" stroke-width="3"/>` : ruhe)
    + bild('blick', raum === 'platz' ? flaeche('#c64600') + spiel(x + 7, y + 7, .8) : raum === 'kind' ? spiel(x, y, 1) + `<rect x="${x + b - 21}" y="${y + 4}" width="17" height="8" rx="4" fill="#ff7800" stroke="#fff"/>` : ruhe)
    + bild('sichern', mit(['wohn', 'kind']) ? sichert : ruhe));
});

const TUN = {
  updates: { laeuft: true, name: ['Updates', 'Updates'], kabel: ['wohn', 'kind'], bild: 'M12 4v11m-5-5 5 5 5-5M5 20h14',
    text: ['Updates für alle: erst ein PC, und wenn das klappt, der Rest. Vorher siehst du, was sich ändert.', 'Updates for everyone: first one PC, then the rest if it went well. You see what changes beforehand.'] },
  anruf: { name: ['Anrufen', 'Call'], kabel: [], bild: 'M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z',
    text: ['Papa ruft im Kinderzimmer an. Die Kamera dort geht erst an, wenn jemand auf „Annehmen“ klickt.', 'Dad calls the children’s room. The camera there only turns on when somebody clicks “Accept”.'] },
  zeit: { name: ['Zeit', 'Time'], kabel: ['kind'], bild: 'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18',
    text: ['Feierabend: Die Zeit für heute ist um, der Kinder-PC sperrt sich. Gute Nacht!', 'Time’s up for today and the child’s PC locks itself. Good night!'] },
  blick: { name: ['Blick', 'View'], kabel: ['kind'], bild: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
    text: ['Du siehst den Bildschirm im Kinderzimmer. Oben rechts leuchtet dort das orange Zeichen, damit es jeder merkt.', 'You see the screen in the children’s room. The orange sign is lit there at the top right, so everyone notices.'] },
  sichern: { laeuft: true, name: ['Sichern', 'Back up'], kabel: ['wohn', 'kind'], bild: 'M4 7h16v13H4zM3 3h18v4H3zM10 11h4',
    text: ['Bilder und Dokumente wandern verschlüsselt in deine Sicherung.', 'Pictures and documents go into your backup, encrypted.'] },
};
const RAUM = {
  platz: ['Dein Platz: Hier läuft FamilyTux. Alle anderen PCs hängen an deiner Leitung.', 'Your place: this is where FamilyTux runs. All other PCs are on your line.'],
  wohn: ['Wohnzimmer: Alles ruhig. Ein Knopf am PC reicht, wenn hier jemand Hilfe braucht.', 'Living room: all quiet. One button on the PC is enough if somebody needs help here.'],
  kind: ['Kinderzimmer: „Noch 15 Minuten, bitte?“', 'Children’s room: “15 more minutes, please?”'],
  server: ['Heimserver: Er braucht kein FamilyTux, ihm genügt SSH.', 'Home server: it doesn’t need FamilyTux, SSH is enough.'],
};
const NAME = { platz: ['Dein Platz', 'Your place'], wohn: ['Wohnzimmer', 'Living room'], kind: ['Kinderzimmer', 'Children’s room'], server: ['Heimserver', 'Home server'], werk: ['Werkstatt', 'Workshop'] };
let meldung = ['Klick auf ein Zimmer oder drück eine Taste.', 'Click a room or press a key.'];
const sage = m => { meldung = m; $('meldung').textContent = t(m) };
const leiste = $('touchbar');
leiste.innerHTML = Object.entries(TUN).map(([k, a]) => `<button type="button" data-tun="${k}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${a.bild}"/></svg><span></span></button>`).join('');
alle('#kabel path').forEach(p => p.setAttribute('pathLength', 1));
/* Der PC in der Werkstatt und der Server im Keller lassen sich ein- und ausschalten. Ist einer aus, merkt FamilyTux
   seine Updates vor und holt sie nach. Sicherungen holt die App nicht nach, darum sagt die Seite das auch so. */
const DAUER = 3200;
const TEXT = {
  werk: {
    an: ['Werkstatt: Der PC läuft. Noch ein Klick schaltet ihn wieder aus.', 'Workshop: the PC is running. Another click turns it off again.'],
    aus: ['Werkstatt: Der PC ist aus. FamilyTux zeigt ihn jetzt als nicht erreichbar.', 'Workshop: the PC is off. FamilyTux now shows it as unreachable.'],
    vorgemerkt: ['Erst ein PC, dann der Rest. Die Werkstatt ist aus, ihre Updates sind vorgemerkt: Schalte den PC dort ein!', 'First one PC, then the rest. The workshop is off, so its updates are scheduled: turn that PC on!'],
    holt: ['Die Werkstatt ist wieder da, und FamilyTux holt die vorgemerkten Updates nach.', 'The workshop is back, and FamilyTux catches up on the scheduled updates.'],
    fertig: ['Werkstatt: Die Updates sind nachgeholt, der PC ist wieder auf dem neuesten Stand.', 'Workshop: the updates are done, and the PC is up to date again.'],
    abbruch_updates: ['Werkstatt: Mitten im Update ausgeschaltet! FamilyTux merkt es vor und holt es nach. Bei einem echten PC lieber warten.', 'Workshop: turned off in the middle of an update! FamilyTux schedules it again. With a real PC, better wait.'],
    ohne: ['Die Werkstatt ist aus und wird nicht gesichert. Schalte den PC dort ein und klick noch einmal auf „Sichern“.', 'The workshop is off and is not backed up. Turn that PC on and click “Back up” again.'],
    an_sichern: ['Werkstatt: Der PC läuft. Jetzt klappt es auch mit dem Sichern.', 'Workshop: the PC is running. Now backing up works, too.'],
    abbruch_sichern: ['Werkstatt: Mitten im Sichern ausgeschaltet! Diese Sicherung fehlt jetzt, also später noch einmal sichern.', 'Workshop: turned off in the middle of a backup! That backup is missing now, so back up again later.'],
  },
  server: {
    an: ['Heimserver: Er ist wieder hochgefahren, alle Lämpchen sind grün.', 'Home server: it has started up again, all lights are green.'],
    aus: ['Heimserver: Fünfmal gedrückt, jetzt ist er aus. Ein Klick schaltet ihn wieder ein.', 'Home server: five presses, and now it is off. One click turns it back on.'],
    vorgemerkt: ['Erst ein PC, dann der Rest. Der Heimserver ist aus, seine Updates sind vorgemerkt: Schalte ihn ein!', 'First one PC, then the rest. The home server is off, so its updates are scheduled: turn it on!'],
    holt: ['Der Heimserver ist wieder da, und FamilyTux holt die vorgemerkten Updates nach.', 'The home server is back, and FamilyTux catches up on the scheduled updates.'],
    fertig: ['Heimserver: Die Updates sind nachgeholt, er ist wieder auf dem neuesten Stand.', 'Home server: the updates are done, and it is up to date again.'],
    abbruch_updates: ['Heimserver: Mitten im Update ausgeschaltet! FamilyTux merkt es vor und holt es nach. Bei einem echten Server lieber warten.', 'Home server: turned off in the middle of an update! FamilyTux schedules it again. With a real server, better wait.'],
    ohne: ['Der Heimserver ist aus und wird nicht gesichert. Schalte ihn ein und klick noch einmal auf „Sichern“.', 'The home server is off and is not backed up. Turn it on and click “Back up” again.'],
    an_sichern: ['Heimserver: Er läuft wieder. Jetzt klappt es auch mit dem Sichern.', 'Home server: it is running again. Now backing up works, too.'],
    abbruch_sichern: ['Heimserver: Mitten im Sichern ausgeschaltet! Diese Sicherung fehlt jetzt, also später noch einmal sichern.', 'Home server: turned off in the middle of a backup! That backup is missing now, so back up again later.'],
  },
  beide: {
    vorgemerkt: ['Werkstatt und Heimserver sind aus, ihre Updates sind vorgemerkt: Schalte beide ein!', 'The workshop and the home server are off, so their updates are scheduled: turn both on!'],
    ohne: ['Werkstatt und Heimserver sind aus und werden nicht gesichert. Schalte sie ein und klick noch einmal auf „Sichern“.', 'The workshop and the home server are off and are not backed up. Turn them on and click “Back up” again.'],
  },
};
// tut: was dort gerade läuft ('updates' oder 'sichern'), wartet: Updates vorgemerkt, fehlt: Sicherung ausgefallen
const GERAET = {
  werk: { an: false, wartet: false, fehlt: false, tut: '', uhr: 0 },
  server: { an: true, wartet: false, fehlt: false, tut: '', uhr: 0 },
};
let bereit = false; // erst wenn die Uhr unten eingerichtet ist
const raumVon = n => haus.querySelector(`[data-raum=${n}]`);
const zeigeGeraete = () => {
  Object.entries(GERAET).forEach(([n, g]) => {
    haus.dataset[n] = g.tut || (g.an ? 'an' : 'aus');
    raumVon(n).classList.toggle('wartet', g.wartet);
    raumVon(n).classList.toggle('fehlt', g.fehlt);
    raumVon(n).setAttribute('aria-pressed', g.an);
  });
  if (bereit) zeigeTag();
};
const starte = (n, was) => {
  const g = GERAET[n];
  clearTimeout(g.uhr); g.tut = was;
  if (was === 'updates') g.wartet = false;
  g.uhr = setTimeout(() => {
    const nachgeholt = meldung === TEXT[n].holt;
    g.tut = ''; zeigeGeraete();
    if (nachgeholt) sage(TEXT[n].fertig);
  }, DAUER);
};
const schalte = n => {
  const g = GERAET[n], lief = g.tut, ohneSicherung = g.fehlt, kabel = haus.querySelector(`[data-z=${n}]`);
  clearTimeout(g.uhr); g.tut = ''; g.an = !g.an;
  kabel.classList.remove('an');
  if (lief === 'updates') g.wartet = true;
  g.fehlt = lief === 'sichern';
  if (g.an && g.wartet) {
    starte(n, 'updates');
    kabel.getBoundingClientRect(); kabel.classList.add('an');
    sage(TEXT[n].holt);
  } else sage(TEXT[n][lief ? 'abbruch_' + lief : !g.an ? 'aus' : ohneSicherung ? 'an_sichern' : 'an']);
  zeigeGeraete();
};
// Der Server blinkt bei jedem Klick, beim fünften schnell hintereinander geht er aus
let klicks = 0, klickUhr = 0, blinkUhr = 0;
const blinke = () => {
  const r = raumVon('server');
  r.classList.remove('blinkt'); r.getBoundingClientRect(); r.classList.add('blinkt');
  clearTimeout(blinkUhr); blinkUhr = setTimeout(() => r.classList.remove('blinkt'), 1700);
};
const drueckeServer = () => {
  clearTimeout(klickUhr); klickUhr = setTimeout(() => { klicks = 0 }, 1800);
  if (!GERAET.server.an) { klicks = 0; schalte('server'); blinke(); return }
  if (++klicks >= 5) { klicks = 0; raumVon('server').classList.remove('blinkt'); schalte('server'); return }
  blinke();
  if (haus.dataset.tun === 'anruf') { tue(''); sage(SERVER_RUF) }
  else sage(klicks < 3 ? RAUM.server : SERVER_GENUG);
};
zeigeGeraete();

// Angerufen wird nur, wo jemand sitzt: erst das Kinderzimmer, beim zweiten Druck das Wohnzimmer. Keller und Werkstatt klingeln nie.
const WOHN_RUF = ['Jetzt klingelt es im Wohnzimmer. Dort sitzt jemand Erwachsenes, also gilt auch ein Nein.', 'Now it rings in the living room. An adult sits there, so a no counts, too.'];
const SERVER_RUF = ['Den Heimserver muss man nicht anrufen, der brummt sowieso nur.', 'No need to call the home server, all it does is hum.'];
const SERVER_GENUG = ['Heimserver: Er blinkt schon ganz nervös. Drück lieber nicht noch öfter …', 'Home server: it is already blinking nervously. Better not keep pressing …'];
let tunUhr = 0;
const tue = k => {
  clearTimeout(tunUhr);
  // Anrufen, Zeit und Blick schaltet ein weiterer Druck ab, Updates und Sichern beginnen dann von vorn
  const wen = k !== 'anruf' ? '' : haus.dataset.tun !== k ? 'kind' : haus.dataset.wen === 'kind' ? 'wohn' : '';
  if (haus.dataset.tun === k && !TUN[k].laeuft && !wen) k = '';
  delete haus.dataset.tun;
  haus.dataset.wen = wen;
  alle('#kabel path').forEach(p => p.classList.remove('an'));
  haus.getBoundingClientRect(); // Animationen von vorn beginnen
  if (k) {
    haus.dataset.tun = k;
    alle('#kabel path').forEach(p => p.classList.toggle('an', p.dataset.z === wen || TUN[k].kabel.includes(p.dataset.z) || (!!TUN[k].laeuft && !!GERAET[p.dataset.z]?.an)));
    huepf(haus.querySelector('#r-platz .tux'));
    const ausgeschaltet = Object.keys(GERAET).filter(n => !GERAET[n].an);
    Object.values(GERAET).forEach(g => { g.fehlt = k === 'sichern' && !g.an; if (k === 'updates' && !g.an) g.wartet = true });
    if (TUN[k].laeuft) {
      Object.keys(GERAET).forEach(n => { if (GERAET[n].an) starte(n, k) });
      // Beides wird von selbst fertig, danach ist die Taste wieder frei
      tunUhr = setTimeout(() => { delete haus.dataset.tun; zeigeTag(); alle('button', leiste).forEach(b => b.setAttribute('aria-pressed', false)) }, DAUER);
    }
    zeigeGeraete();
    const fehlen = ausgeschaltet.length && TUN[k].laeuft ? TEXT[ausgeschaltet.length > 1 ? 'beide' : ausgeschaltet[0]] : null;
    sage(fehlen ? fehlen[k === 'updates' ? 'vorgemerkt' : 'ohne'] : wen === 'wohn' ? WOHN_RUF : TUN[k].text);
  } else sage(RAUM.platz);
  zeigeTag();
  alle('button', leiste).forEach(b => b.setAttribute('aria-pressed', b.dataset.tun === k));
};
leiste.addEventListener('click', e => { const b = e.target.closest('button'); if (b) tue(b.dataset.tun) });
const besuche = r => {
  if (r.dataset.raum === 'werk') return schalte('werk');
  if (r.dataset.raum === 'server') { drueckeServer(); wecke('server'); return }
  if (haus.dataset.tun) tue('');
  sage(RAUM[r.dataset.raum]);
  const p = r.querySelector('.tux'); if (p) huepf(p);
  wecke(r.dataset.raum);
};
alle('.raum', haus).forEach(r => {
  r.addEventListener('click', () => besuche(r));
  r.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); besuche(r) } });
});
neuzeichnen.push(() => {
  $('meldung').textContent = t(meldung);
  alle('button', leiste).forEach(b => b.lastChild.textContent = t(TUN[b.dataset.tun].name));
  alle('.raum', haus).forEach(r => r.setAttribute('aria-label', t(NAME[r.dataset.raum])));
});

/* ---------- Das Haus lebt mit der Uhr des Besuchers ---------- */
// Zum Ansehen: ?uhr=22 oder ?uhr=6:45 stellt die Uhr, ?feuerwerk zeigt Silvester
const frage = new URLSearchParams(location.search);
const gestellt = /^(\d{1,2})(?:[:.](\d{2}))?$/.exec(frage.get('uhr') || '');
const jetzt = () => {
  const d = new Date();
  if (gestellt) d.setHours(+gestellt[1], +(gestellt[2] || 0), 0, 0);
  return d;
};
// Silvester: vom 31. Dezember an bis drei Uhr am Neujahrsmorgen
const silvester = (d = jetzt()) => frage.has('feuerwerk') || (d.getMonth() === 11 && d.getDate() === 31) || (d.getMonth() === 0 && d.getDate() === 1 && d.getHours() < 3);
const SCHLAF = { platz: [23, 6.5], kind: [20, 7], wohn: [22, 7.5] };
const zwischen = (h, [von, bis]) => von < bis ? h >= von && h < bis : h >= von || h < bis;
const geweckt = {};
alle('.raum', haus).forEach(r => {
  const dunst = r.querySelector('.innen').cloneNode();
  dunst.setAttribute('class', 'dunst');
  r.insertBefore(dunst, r.querySelector('.pc,.led')); // Bildschirme und Lämpchen leuchten darüber
});
// Bahn von Sonne und Mond: links hinter dem Hügel hoch, am Dach entlang und rechts wieder hinunter
const bahn = (el, t) => {
  const sichtbar = t > -.04 && t < (el.id === 'mond' ? 1 : 1.04);
  el.style.display = sichtbar ? '' : 'none';
  if (!sichtbar) return;
  const x = -30 + 660 * t, bogen = 660 - 640 * Math.max(0, Math.sin(Math.PI * t)) ** .7;
  const dach = x > 20 && x < 580 ? Math.abs(x - 300) * .79 - 20 : 999;
  el.setAttribute('transform', `translate(${x.toFixed(1)} ${Math.max(10, Math.min(bogen, dach)).toFixed(1)})`);
};
function zeigeTag() {
  const d = jetzt(), h = d.getHours() + d.getMinutes() / 60, party = silvester(d);
  const jahr = Math.cos(2 * Math.PI * ((d - new Date(d.getFullYear(), 0, 1)) / 864e5 + 10) / 365); // 1 im Winter, -1 im Sommer
  const auf = 6.6 + 1.7 * jahr, unter = 18.9 - 2.5 * jahr, hell = h > auf && h < unter;
  bahn($('sonne'), (h - auf) / (unter - auf));
  bahn($('mond'), ((h - unter + 24) % 24) / (24 - unter + auf));
  $('sterne').style.opacity = Math.min(1, Math.max(0, hell ? 0 : Math.min((h - unter + 24) % 24, (auf - h + 24) % 24) / 1.2));
  const tun = haus.dataset.tun, LICHT = { platz: [[6.5, auf + .6], [unter - .1, 23]], kind: [[7, auf + .6], [unter + .2, 20]], wohn: [[7.500, auf + .6], [unter + .5, 22]] };
  alle('.raum', haus).forEach(r => {
    const n = r.dataset.raum;
    const wach = geweckt[n] || (tun && n === 'platz') || (tun === 'anruf' && haus.dataset.wen === n) || (tun === 'blick' && n === 'kind');
    const schlaeft = n in SCHLAF && ((n === 'kind' && tun === 'zeit') || (!wach && !party && zwischen(h, SCHLAF[n])));
    const lampe = wach || (party && !hell && n in SCHLAF) || (n === 'werk' && GERAET.werk.an) || (LICHT[n] || []).some(([a, b]) => a < b && h >= a && h < b);
    r.classList.toggle('schlaeft', schlaeft);
    r.dataset.licht = n === 'kind' && tun === 'zeit' ? 'an' : schlaeft ? 'aus' : hell && !(LICHT[n] || []).some(([a, b]) => a < b && h >= a && h < b) ? 'tag' : lampe ? 'an' : 'aus';
  });
}
// Ein Klick macht nachts kurz Licht und weckt, wer dort schläft
function wecke(n) {
  clearTimeout(geweckt[n]);
  geweckt[n] = setTimeout(() => { delete geweckt[n]; zeigeTag() }, 8000);
  zeigeTag();
}
zeigeTag();
bereit = true;
if (!gestellt) setInterval(zeigeTag, 60000);

/* ---------- Feuerwerk überm Dach, nur an Silvester ---------- */
{
  const buehne = $('oben'), cv = $('feuerwerk'), cx = cv.getContext('2d'), knopf = $('ruhe');
  const FARBEN = [['#ff7800', '#ffd27a'], ['#ff4f6d', '#ffc2cc'], ['#8d5cf6', '#d6c6ff'], ['#33d17a', '#c9f7dc'], ['#62a0ea', '#d5e6ff'], ['#f8e45c', '#ffffff']];
  let raketen = [], funken = [], naechste = 0, laeuft = false, sichtbar = true, halt = false, vorher = 0;
  const masse = () => { const d = Math.min(devicePixelRatio || 1, 2); cv.width = buehne.clientWidth * d; cv.height = buehne.clientHeight * d; cx.setTransform(d, 0, 0, d, 0, 0) };
  const zuende = () => { const d = jetzt(); return d.getHours() === 0 && d.getMinutes() < 15 }; // um Mitternacht kracht es richtig
  const steige = () => {
    const a = buehne.getBoundingClientRect(), b = haus.getBoundingClientRect(), m = Math.min(b.width, b.height);
    const seite = Math.random() < .5 ? -1 : 1, x = b.left - a.left + b.width / 2 + seite * m * (.12 + Math.random() * .45);
    raketen.push({ x: x - seite * 18, y: b.top - a.top + m * .55, zx: x, zy: Math.max(74, b.top - a.top + m * (Math.random() * .24 - .04)), t: 0, y0: b.top - a.top + m * .55, g: m / 560, f: FARBEN[Math.floor(Math.random() * FARBEN.length)] });
  };
  const platze = r => {
    const n = 60 + Math.floor(Math.random() * 24), kraft = (150 + Math.random() * 90) * Math.max(.7, r.g);
    for (let i = 0; i < n; i++) {
      const w = i / n * 6.283, k = kraft * (i % 3 ? 1 : .55);
      funken.push({ x: r.zx, y: r.zy, vx: Math.cos(w) * k, vy: Math.sin(w) * k, a: 0, ende: 1.6 + Math.random() * .9, f: r.f[i % 3 ? 0 : 1], g: i % 4 ? 4 : 5 });
    }
  };
  const punkt = (x, y, g, f, o) => { cx.globalAlpha = o; cx.fillStyle = f; cx.fillRect(Math.round(x / 2) * 2, Math.round(y / 2) * 2, g, g) }; // Pixel wie bei den Faltern
  const bild = zeit => {
    if (halt || !sichtbar || document.hidden || !silvester()) { laeuft = false; cx.clearRect(0, 0, buehne.clientWidth, buehne.clientHeight); raketen = []; funken = []; return }
    const s = Math.min(.05, (zeit - vorher) / 1000); vorher = zeit;
    if (zeit > naechste) { steige(); naechste = zeit + (zuende() ? 300 : 650) + Math.random() * (zuende() ? 450 : 1100) }
    cx.clearRect(0, 0, buehne.clientWidth, buehne.clientHeight);
    raketen = raketen.filter(r => {
      r.t += s / .9;
      if (r.t >= 1) { platze(r); return false }
      const e = 1 - (1 - r.t) ** 2;
      for (let i = 0; i < 5; i++) { const q = Math.max(0, e - i * .035); punkt(r.x + (r.zx - r.x) * q, r.y0 + (r.zy - r.y0) * q, 4 - i * .5, i ? '#ff9d3d' : '#fff', 1 - i * .18) }
      return true;
    });
    funken = funken.filter(p => {
      p.a += s; if (p.a > p.ende) return false;
      p.vx *= 1 - 1.5 * s; p.vy = p.vy * (1 - 1.5 * s) + 62 * s; p.x += p.vx * s; p.y += p.vy * s;
      const o = 1 - (p.a / p.ende) ** 2;
      punkt(p.x - p.vx * .05, p.y - p.vy * .05, 3, p.f, o * .5); punkt(p.x, p.y, p.g, p.f, o);
      return true;
    });
    cx.globalAlpha = 1;
    requestAnimationFrame(bild);
  };
  const los = () => { if (!laeuft && !halt && sichtbar && !ruhig && silvester()) { laeuft = true; vorher = performance.now(); naechste = vorher + 300; requestAnimationFrame(bild) } };
  const pruefe = () => { const an = silvester() && !ruhig; cv.hidden = knopf.hidden = !an; if (an) los() };
  const groesse = new ResizeObserver(masse); groesse.observe(buehne);
  const blick = new IntersectionObserver(e => { sichtbar = e[0].isIntersecting; los() }); blick.observe(buehne);
  document.addEventListener('visibilitychange', los);
  // Teilt sich die Wahl mit „Bewegung anhalten“ auf mordulab.bid
  const setze = an => { halt = an; knopf.setAttribute('aria-pressed', an); los() };
  try { setze(localStorage.getItem('pause') === '1') } catch {}
  knopf.addEventListener('click', () => { setze(!halt); merke('pause', halt ? '1' : '0') });
  pruefe(); setInterval(pruefe, 30000);
}

/* ---------- Bildschirmzeit ---------- */
const z = { rest: 42, weg: 48, zu: false, bitte: false, wort: null };
const male = () => {
  const ganz = z.rest + z.weg, min = z.zu ? 0 : z.rest, leer = min === 0;
  $('noch').textContent = z.zu ? t(['Gesperrt', 'Locked']) : t([`Noch ${z.rest} Min.`, `${z.rest} min left`]);
  $('verbraucht').textContent = t([`${z.weg} von ${ganz} Min. verbraucht`, `${z.weg} of ${ganz} min used`]);
  $('balken').style.width = z.weg / ganz * 100 + '%';
  $('zahl').textContent = min;
  $('zahltext').textContent = t(['Minuten übrig', 'minutes left']);
  $('ring').style.strokeDasharray = `${min / ganz * 100} 100`;
  $('ring').style.opacity = leer ? 0 : 1;
  $('ring').style.stroke = min <= 15 ? 'var(--orange)' : '';
  $('kindtext').textContent = t(z.wort || (leer ? ['Für heute ist Schluss.', 'That’s it for today.'] : ['Viel Spaß! Du siehst immer, wie viel Zeit noch bleibt.', 'Have fun! You can always see how much time is left.']));
  $('frage').textContent = z.bitte ? t(['Papa ist gefragt …', 'Asking Dad …']) : t(['Noch 15 Minuten bitte', '15 more minutes, please']);
  $('frage').disabled = z.bitte;
  $('sperre').textContent = z.zu ? t(['Entsperren', 'Unlock']) : t(['Jetzt sperren', 'Lock now']);
  $('bitte').classList.toggle('da', z.bitte);
  $('bittetext').textContent = z.bitte ? t(['Dein Kind möchte noch 15 Minuten', 'Your child would like 15 more minutes']) : t(['Gerade keine Bitte offen', 'No open requests']);
};
const antworte = ja => {
  z.bitte = false;
  if (ja) { z.rest += 15; z.zu = false }
  z.wort = ja ? ['Papa hat Ja gesagt: 15 Minuten mehr!', 'Dad said yes: 15 more minutes!'] : ['Papa hat diesmal Nein gesagt.', 'Dad said no this time.'];
  male(); if (ja) huepf($('zuschauer')); $('frage').focus({ preventScroll: true });
};
$('frage').addEventListener('click', () => { z.bitte = true; z.wort = null; male() });
alle('.ja').forEach(b => b.addEventListener('click', () => antworte(true)));
alle('#nein,.nein2').forEach(b => b.addEventListener('click', () => antworte(false)));
alle('[data-min]').forEach(b => b.addEventListener('click', () => { z.rest = Math.min(240, Math.max(0, z.rest + +b.dataset.min)); z.wort = null; male() }));
$('sperre').addEventListener('click', () => { z.zu = !z.zu; z.wort = null; male() });
neuzeichnen.push(male);

/* ---------- Funktionen ---------- */
const SCHAU = [
  ['overview', 980, 900, ['Alle PCs auf einen Blick', 'Every PC at a glance'], ['CPU, RAM, Speicher und Netz, dazu wartende Updates und das Alter der letzten Sicherung. Filterbar nach Gruppen.', 'CPU, RAM, storage and network, plus waiting updates and the age of the last backup. With groups to filter by.']],
  ['software', 1055, 755, ['Updates und Software', 'Updates and software'], ['Ein Store für jeden PC, aus Paketquellen und Flatpak. Updates mit Vorschau, auf Wunsch für mehrere PCs auf einmal.', 'A store for every PC, from package sources and Flatpak. Updates come with a preview, for several PCs at once if you like.']],
  ['view', 1000, 640, ['Hinschauen und helfen', 'Look and lend a hand'], ['Sieh den anderen Bildschirm und übernimm auf Wunsch Maus und Tastatur. Dateien ziehst du einfach ins Fenster.', 'See the other screen and take over mouse and keyboard if you like. Drag files straight into the window.']],
  ['mail', 980, 900, ['„Ich brauche Hilfe“', '“I need help”'], ['Ein Knopf am anderen PC sagt dir Bescheid, auch ohne Worte und immer ohne Bild vom Bildschirm. Auch Dateien kommen so zu dir.', 'A button on the other PC lets you know, even without words and always without a picture of the screen. Files reach you this way, too.']],
  ['call', 720, 600, ['Videoanruf', 'Video call'], ['Direkt zwischen den PCs und in beide Richtungen. Auf dem Knopf steht, wer du bist: „Papa anrufen“ oder „Enkel anrufen“.', 'Straight between the PCs and in both directions. The button says who you are: “Call Dad” or “Call Grandson”.']],
  ['backup', 980, 820, ['Sicherungen', 'Backups'], ['Ordner anhaken und sichern: auf die Festplatte, zu OneDrive oder Google Drive. Zurück kommt auf Wunsch nur, was fehlt.', 'Tick folders and back them up: to a local folder, OneDrive or Google Drive. If you like, only what is missing comes back.']],
];
$('schau').innerHTML = SCHAU.map(([d, b, h, n, p], i) => `<div class="punkt"><h3><button type="button" aria-controls="s-${d}">${[0, 1].map(s => `<span lang="${['de', 'en'][s]}">${n[s]}</span>`).join('')}</button></h3><div id="s-${d}">${[0, 1].map(s => { const l = ['de', 'en'][s]; return `<p lang="${l}">${p[s]}</p><figure lang="${l}"><img src="img/${l}/${d}.webp" width="${b}" height="${h}" alt="${n[s]}" loading="lazy"></figure>` }).join('')}</div></div>`).join('');
const punkte = alle('.punkt');
const oeffne = p => punkte.forEach(q => { q.classList.toggle('offen', q === p); q.querySelector('button').setAttribute('aria-expanded', q === p) });
punkte.forEach(p => p.addEventListener('click', e => { if (e.target.closest('button')) oeffne(p) }));
oeffne(punkte[0]);

/* ---------- Altersstufen ---------- */
const REGEL = [
  { s: [['Steuern', 'Control'], ['Geht sofort. Ablehnen kann man es nicht.', 'Starts right away. It can’t be refused.']], a: [['Anruf', 'Call'], ['Geht sofort auf.', 'Opens right away.']] },
  { s: [['Steuern', 'Control'], ['Zweimal am Tag gilt ein Nein, beim dritten Mal geht es trotzdem.', 'A no counts twice a day, the third time it goes ahead anyway.']], a: [['Anruf', 'Call'], ['Zweimal am Tag darf man ablehnen.', 'Can be refused twice a day.']] },
  { s: [['Steuern', 'Control'], ['Ein Nein ist ein Nein.', 'No means no.']], a: [['Anruf', 'Call'], ['Ein Nein ist ein Nein.', 'No means no.']] },
];
const alter = () => {
  const j = +$('jahre').value, i = j < 12 ? 0 : j < 18 ? 1 : 2;
  $('jahrzahl').textContent = j;
  const zeilen = [REGEL[i].s, REGEL[i].a, [['Sperren', 'Blocking'], i < 2 ? ['Webseiten und Programme lassen sich sperren.', 'Websites and programs can be blocked.'] : ['Keine. Sperren gibt es nur für Kinder unter 18.', 'None. Blocking is only for children under 18.']]];
  $('regeln').innerHTML = zeilen.map(([n, w]) => `<dt>${t(n)}</dt><dd>${t(w)}</dd>`).join('');
  $('wuchs').dataset.s = j < 12 ? 'k' : j < 18 ? 't' : j < 60 ? 'e' : 'o';
  const g = j < 18 ? .42 + (j - 4) / 14 * .5 : j < 60 ? .94 : .94 - (j - 60) / 25 * .08;
  $('wuchs').setAttribute('style', `transform:translate(160px,358px) scale(${g})`);
};
$('jahre').addEventListener('input', alter);
neuzeichnen.push(alter);

/* ---------- Installieren ---------- */
let kopiert = null;
const kopf = () => $('kopieren').textContent = t(kopiert || ['Befehle kopieren', 'Copy commands']);
$('kopieren').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('befehl').textContent); kopiert = ['Kopiert', 'Copied'] }
  catch { getSelection().selectAllChildren($('befehl')); kopiert = ['Markiert, jetzt Strg+C', 'Selected, now press Ctrl+C'] }
  kopf(); setTimeout(() => { kopiert = null; kopf() }, 2500);
});
neuzeichnen.push(kopf);
const zahlen = $('zahlen');
const wuerfle = () => { const n = String(Math.floor(Math.random() * 900) + 100) + ' ' + String(Math.floor(Math.random() * 900) + 100); alle('span', zahlen).forEach(s => s.textContent = n) };
wuerfle();
zahlen.addEventListener('click', () => { if (!zahlen.classList.toggle('gleich')) wuerfle() });
neuzeichnen.push(() => zahlen.setAttribute('aria-label', t(['Zahlen vergleichen', 'Compare the numbers'])));

/* ---------- Pinguin im Fuß: watschelt dem Zeiger nach ---------- */
{
  const eis = $('eis'), l = $('laeufer');
  let x = innerWidth * .12, ziel = x, an = false;
  const geh = zeit => {
    const d = ziel - x;
    if (Math.abs(d) < 2) { an = false; l.style.transform = `translateX(${x}px)`; return }
    // Weit weg rutscht er auf dem Bauch, nah dran watschelt er
    const rutscht = Math.abs(d) > 420;
    x += Math.sign(d) * Math.min(Math.abs(d), rutscht ? 11 : 3);
    l.style.transform = `translateX(${x}px) rotate(${rutscht ? Math.sign(d) * 82 : Math.sin(zeit / 70) * 9}deg)`;
    requestAnimationFrame(geh);
  };
  const ruf = e => { ziel = Math.max(6, Math.min(eis.clientWidth - 56, e.clientX - 25)); if (!an && !ruhig) { an = true; requestAnimationFrame(geh) } };
  document.querySelector('footer').addEventListener('pointermove', ruf);
  document.querySelector('footer').addEventListener('pointerdown', ruf);
}

/* ---------- Nachtfalter von mordulab.bid: nur wenn sich der Zeiger bewegt ---------- */
{
  const buehne = $('oben'), cv = $('falter'), cx = cv.getContext('2d');
  const BILDER = [['1.....1', '11...11', '.11211.', '..121..', '.11211.', '.1...1.'], ['.......', '..1.1..', '..121..', '..121..', '..121..', '...2...']];
  const schar = Array.from({ length: innerWidth < 700 ? 6 : 12 }, (_, i) => ({ x: innerWidth * (.45 + Math.random() * .5), y: 90 + Math.random() * 420, vx: 0, vy: 0, g: 2 + i % 3 * .5, f: ['#f4efe4', '#ffcf8c', '#b9cbe2'][i % 3], w: Math.random() * 6.3, r: 30 + Math.random() * 90 }));
  let maus = null, bis = 0, an = false;
  const masse = () => { const d = Math.min(devicePixelRatio || 1, 2); cv.width = buehne.clientWidth * d; cv.height = buehne.clientHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); zeichne(0) };
  const zeichne = zeit => {
    cx.clearRect(0, 0, buehne.clientWidth, buehne.clientHeight);
    schar.forEach((m, i) => BILDER[Math.floor(zeit / 90 + i) % 2].forEach((zl, y) => [...zl].forEach((p, x) => {
      if (p === '.') return;
      cx.fillStyle = p === '2' ? '#7a5a3a' : m.f;
      cx.fillRect(Math.round(m.x) + (x - 3.5) * m.g, Math.round(m.y) + (y - 3) * m.g, m.g, m.g);
    })));
  };
  const flieg = zeit => {
    if (zeit > bis) { an = false; zeichne(0); return }
    schar.forEach((m, i) => {
      m.w += .02 + i % 5 * .004;
      const zx = maus.x + Math.cos(m.w * 1.7 + i) * m.r, zy = maus.y + Math.sin(m.w * 2.1 + i) * m.r * .8;
      m.vx = (m.vx + (zx - m.x) * .002 + (Math.random() - .5) * .5) * .95;
      m.vy = (m.vy + (zy - m.y) * .002 + (Math.random() - .5) * .5) * .95;
      m.x += m.vx; m.y += m.vy;
    });
    zeichne(zeit); requestAnimationFrame(flieg);
  };
  const groesse = new ResizeObserver(masse); groesse.observe(buehne);
  buehne.addEventListener('pointermove', e => {
    const r = buehne.getBoundingClientRect();
    maus = { x: e.clientX - r.left, y: e.clientY - r.top }; bis = performance.now() + 2500;
    if (!an && !ruhig) { an = true; requestAnimationFrame(flieg) }
  });
}

/* Ganz oben bleibt die Leiste durchsichtig */
const nav = document.querySelector('nav');
const rolle = () => nav.classList.toggle('oben', scrollY < 12);
addEventListener('scroll', rolle, { passive: true });
rolle();

/* ---------- Sprache ---------- */
const alles = () => neuzeichnen.forEach(f => f());
$('sprache').addEventListener('click', () => { wurzel.lang = wurzel.lang === 'de' ? 'en' : 'de'; merke('sprache', wurzel.lang); alles() });
alles();
}
