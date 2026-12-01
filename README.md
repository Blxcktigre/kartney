# Kartney

Eine kleine Karteikarten-App zum Lernen. Läuft im Browser auf Handy und Laptop.

- **Fächer → Themen → Karten**, mit Suche und Bildern
- **Lernmodus:** Karte umdrehen, dann einsortieren in „Kann ich“, „Nochmal wiederholen“ oder „Kann ich gar nicht“
- **Karten aus Text** einfügen, Termine mit Countdown, Hell- und Dunkelmodus
- Alle Daten bleiben auf dem eigenen Gerät (Export/Import zum Übertragen)

## Aufbau

| Datei | Wozu |
|---|---|
| `index.html` | Die ganze App: Gerüst (HTML), Aussehen (CSS) und Logik (JavaScript) |
| `manifest.webmanifest` | Name und Symbol, wenn man die App auf den Startbildschirm legt |
| `sw.js` | Sorgt dafür, dass die App auch ohne Internet startet |
| `icon-*.png` | Das App-Symbol |
