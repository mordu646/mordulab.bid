// Alle Projekte der Seite. Neues Projekt = neuer Eintrag hier, mehr ist nicht nötig.
// taste: Beschriftung in der Touch Bar. copr: Paketname, falls es ein COPR gibt.
const GH = 'https://github.com/mordu646/';
const PROJEKTE = [
  {
    taste: 'claude', name: 'Claude Manager', bild: 'img/claude.svg',
    copr: 'claude-manager',
    link: { de: GH + 'claude-desktop-rpm/blob/main/README.de.md', en: GH + 'claude-desktop-rpm' },
    text: {
      de: 'Installiert, aktualisiert und entfernt Claude Desktop, gebaut aus dem offiziellen .deb von Anthropic.',
      en: 'Installs, updates and removes Claude Desktop, built from Anthropic’s official .deb.',
    },
  },
  {
    taste: 'rename', name: 'AR Manager', bild: 'img/ar.svg',
    copr: 'ar-manager',
    link: { de: GH + 'advancedrenamer-rpm/blob/main/README.de.md', en: GH + 'advancedrenamer-rpm' },
    text: {
      de: 'Installiert, aktualisiert und entfernt Advanced Renamer unter Fedora.',
      en: 'Installs, updates and removes Advanced Renamer on Fedora.',
    },
  },
  {
    taste: 'disk', name: 'Open DiskInfo', bild: 'img/disk.png',
    copr: 'open-diskinfo',
    link: { de: GH + 'open-diskinfo/blob/main/README.de.md', en: GH + 'open-diskinfo' },
    text: {
      de: 'Zeigt, wie es deinen Laufwerken geht, mit S.M.A.R.T.- und NVMe-Daten im Stil von CrystalDiskInfo. Ein Port von LinDiskInfo von PacmanicS.',
      en: 'Shows how your drives are doing, with S.M.A.R.T. and NVMe data in the style of CrystalDiskInfo. A port of LinDiskInfo by PacmanicS.',
    },
  },
  {
    taste: 'touch bar', name: 'DFR Creator', bild: 'img/dfr.svg',
    copr: 'dfr-creator',
    link: { de: GH + 'dfr-creator/blob/main/README.de.md', en: GH + 'dfr-creator' },
    text: {
      de: 'Erstellt Icons und bearbeitet das Layout der MacBook-Touch-Bar unter Linux.',
      en: 'Creates icons and edits the layout of the MacBook Touch Bar on Linux.',
    },
  },
  {
    taste: 'guard', name: 'Desktop-Wächter', bild: '',
    link: { de: GH + 'desktop-waechter/blob/main/README.de.md', en: GH + 'desktop-waechter' },
    status: 'Beta',
    text: {
      de: 'Lässt Claude Code einzelne GNOME-Apps bedienen, nur mit deiner Freigabe und mit Not-Aus.',
      en: 'Lets Claude Code use individual GNOME apps, only with your approval and with an emergency stop.',
    },
  },
  {
    taste: 'servers', name: 'Kleeblatt', bild: 'img/kleeblatt.svg',
    link: { de: GH + 'kleeblatt/blob/main/README.de.md', en: GH + 'kleeblatt' },
    status: { de: 'Prototyp', en: 'Prototype' },
    text: {
      de: 'Behält eine Handvoll Debian- und Ubuntu-Server im Blick, hält sie aktuell und sichert ihre Ordner. Ganz normales SSH, kein Agent.',
      en: 'Keeps an eye on a handful of Debian and Ubuntu servers, updates them and backs up their folders. Plain SSH, no agent.',
    },
  },
];
