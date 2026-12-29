#!/bin/sh
# Haengt an style.css und app.js in allen Seiten eine Kennung aus dem Dateiinhalt.
# So laedt der Browser nach einer Aenderung immer die passende Fassung.
# Vor jedem Commit ausfuehren, der style.css oder app.js aendert.
set -e
cd "$(dirname "$0")"
for datei in style.css app.js; do
  kennung=$(sha256sum "$datei" | cut -c1-10)
  muster=$(printf '%s' "$datei" | sed 's/\./\\./g')
  sed -i -E "s#(href|src)=\"(/?)$muster(\?v=[0-9a-f]*)?\"#\1=\"\2$datei?v=$kennung\"#g" ./*.html
done

# Dasselbe fuer die Seite von FamilyTux
cd familytux
for datei in stil.css haus.js; do
  kennung=$(sha256sum "$datei" | cut -c1-10)
  muster=$(printf '%s' "$datei" | sed 's/\./\\./g')
  sed -i -E "s#(href|src)=\"$muster(\?v=[0-9a-f]*)?\"#\1=\"$datei?v=$kennung\"#g" index.html
done
