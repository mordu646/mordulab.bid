# mordulab.bid

**mordulab.bid** is the personal page of mordu: a MacBook with a working terminal, a Touch Bar that opens the projects, a dot matrix printer and a d20 that always rolls a 1.

🇩🇪 [Deutsche Version](README.de.md) · 🌐 [mordulab.bid](https://mordulab.bid) · 📖 [Wiki](https://wiki.mordulab.bid)

[![Written in: HTML, CSS, JavaScript](https://raw.githubusercontent.com/mordu646/mordu646/main/assets/badges/web-en.svg)](https://github.com/mordu646/mordulab.bid)
[![Buy Me a Coffee: mordu](https://raw.githubusercontent.com/mordu646/mordu646/main/assets/badges/buy-me-a-coffee.svg)](https://buymeacoffee.com/mordu)

<p align="center"><img src="docs/screenshot.png" width="640" alt="The page: a MacBook running GNOME on a black background"></p>

## Usage

Plain HTML, CSS and JavaScript, no build step. To view it locally:

```bash
python3 -m http.server
```

| File | What it holds |
|---|---|
| `index.html` | All text in German and English, including the projects. A new project card also adds a Touch Bar key and a dock icon |
| `datenschutz.html` | Privacy and liability |
| `404.html` | The page for wrong addresses |
| `style.css` | The look |
| `app.js` | Terminal, Touch Bar, d20, printer and moths |
| `stempel.sh` | Stamps versions onto the links to `style.css` and `app.js` |

After changing `style.css` or `app.js`, run `./stempel.sh` before committing. It adds a content hash to the file links, so browsers never mix a new page with an old cached file.

## License

The fonts are under the SIL Open Font License ([details](fonts/LIZENZEN.txt)). The wallpaper is the Fedora 42 default by the Fedora Design Team, [CC BY-SA 4.0](img/LIZENZ-f42-tag.txt).

---
by **mordu** · [wiki.mordulab.bid](https://wiki.mordulab.bid)
