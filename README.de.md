# mordulab.bid

**mordulab.bid** ist die persönliche Seite von mordu: ein MacBook mit einem Terminal zum Tippen, eine Touch Bar, die die Projekte öffnet, ein Nadeldrucker und ein d20, der immer eine 1 würfelt.

🇬🇧 [English version](README.md) · 🌐 [mordulab.bid](https://mordulab.bid) · 📖 [Wiki](https://wiki.mordulab.bid)

[![Geschrieben in: HTML, CSS, JavaScript](https://raw.githubusercontent.com/mordu646/mordu646/main/assets/badges/web-de.svg)](https://github.com/mordu646/mordulab.bid)
[![Buy Me a Coffee: mordu](https://raw.githubusercontent.com/mordu646/mordu646/main/assets/badges/buy-me-a-coffee.svg)](https://buymeacoffee.com/mordu)

<p align="center"><img src="docs/screenshot.png" width="640" alt="Die Seite: ein MacBook mit GNOME auf schwarzem Grund"></p>

## Benutzung

Reines HTML, CSS und JavaScript, ohne Build. So siehst du die Seite lokal:

```bash
python3 -m http.server
```

| Datei | Was drinsteht |
|---|---|
| `index.html` | Alle Texte auf Deutsch und Englisch, auch die Projekte. Eine neue Projektkarte ergibt auch eine Taste in der Touch Bar und ein Symbol im Dock |
| `datenschutz.html` | Datenschutz und Haftung |
| `404.html` | Die Seite für falsche Adressen |
| `style.css` | Das Aussehen |
| `app.js` | Terminal, Touch Bar, d20, Drucker und Falter |
| `stempel.sh` | Setzt Versionen an die Verweise auf `style.css` und `app.js` |

Nach Änderungen an `style.css` oder `app.js` vor dem Commit `./stempel.sh` ausführen. Das Skript hängt eine Kennung aus dem Dateiinhalt an die Verweise, damit Browser keine neue Seite mit einer alten Datei aus dem Cache mischen.

## Lizenz

Die Schriften stehen unter der SIL Open Font License ([Details](fonts/LIZENZEN.txt)). Das Hintergrundbild ist der Standard-Hintergrund von Fedora 42 vom Fedora Design Team, [CC BY-SA 4.0](img/LIZENZ-f42-tag.txt).

---
by **mordu** · [wiki.mordulab.bid](https://wiki.mordulab.bid)
