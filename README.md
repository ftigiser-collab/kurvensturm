# Kufensturm

2D-Strategiespiel fürs Handy, Ableger von [Heiße Kufen](https://github.com/ftigiser-collab/heisse-kufen). Zwei Seiten, eine Linie: Hubschrauber setzen die Truppe ab, den Weg zur gegnerischen Basis geht sie allein.

**Spielen:** https://ftigiser-collab.github.io/kurvensturm/ (sobald GitHub Pages aktiv ist). Installierbar und offline spielbar.

## Spielprinzip
- **Linie:** Links deine Hauptbasis, rechts die gegnerische. Beide schicken laufend Einheiten los, die bis zur anderen Seite durchbrechen müssen.
- **Anlanden:** Truppen kommen aus der Luft: Landung, Außenlast oder Fallschirm. Landezone ist deine Hauptbasis, mit FOB die FOB.
- **FOB:** Auf einem von fünf Plätzen absetzen, sobald die eigene Truppe so weit vorn ist. Der Weg wird kürzer, Leute in der Nähe sind besser geschützt. Module: Mörser, SAM-Werfer, Helipad, Werfer, Drohne. Zwei Module passen sofort, alle nach dem Ausbau, jedes hat zwei Stufen. Verlegen bringt 40 % der Kosten zurück.
- **Flugabwehr:** SAM-Werfer (FOB und Hauptbasis), SAM-Panzer und Fliegerfäuste schießen Lenkraketen. Jeder Hubschrauber hat zwei Salven Täuschkörper mit 4,5 Sekunden Pause dazwischen, eine Salve lenkt alle Raketen ab, die gerade anfliegen. Punkte über dem Hubschrauber zeigen den Vorrat, ein roter Rahmen warnt vor einer Rakete.
- **Verwundete:** Etwa die Hälfte der Ausgeschalteten ist nur verwundet. Sanitäter laufen hin, werfen Rauch und beleben sie in vier Sekunden wieder. Der Rettungshubschrauber holt sie ab und bringt Geld.
- **Granaten:** Schützen und MG-Schützen werfen ab und zu Splitter-, Brand-, Blend- oder Rauchgranaten. Im Rauch trifft man deutlich schlechter. Angeschlagene Panzer nebeln sich einmal ein.
- **Befehl:** Vorrücken oder Halten. **Nachschub** erhöht das Einkommen im Gefecht.

## Kampagne und freies Spiel
- **Kampagne:** zwölf Einsätze je Fraktion (Nordstern, Karsk, Falkenried), je Einsatz bis zu drei Sterne. Jeder erste Sieg schaltet eine Maschine frei und macht weitere käuflich. Mit Sold werden Maschinen (fünf Stufen, weitere Ladungen) und die Basis dauerhaft ausgebaut.
- **Freies Spiel:** acht Karten, fünf Wetterlagen, vier Einsatzarten (Sturm, Stellung, Konvoi, Rettung), drei Stärken, drei Streckenlängen, mit eigenen oder allen Einheiten.
- **Geschwader:** fünf Maschinen im ersten Einsatz, bis zu elf ab Einsatz 9 und im freien Spiel, dazu die FOB. Transporter haben von Anfang an zwei Ladungen, je Ausbaustufe kommt eine dazu.
- Alle 68 Maschinen aus Heiße Kufen sind dabei. Die Marine nur auf Küstenkarten.

Der Stand liegt nur auf dem Gerät.

## Bedienung
| | Handy | PC |
|---|---|---|
| Einsatz | Karte antippen | klicken oder Tasten 1 bis 9 und 0 |
| Vormerken | Karte antippen, solange das Geld fehlt oder die Wartung läuft; noch einmal tippen hebt es auf | ebenso |
| Ladung wechseln | Karte gedrückt halten | Rechtsklick |
| Ansicht schieben | ziehen, oder Übersicht oben antippen | ziehen, Pfeiltasten |
| Zoom | zwei Finger | Mausrad |
| Hubschrauber folgen | im Bild antippen | anklicken |
| Zurück zur Front | Fadenkreuz | F |
| Pause | Taste oben rechts | Leertaste |

## Aufbau
Reines HTML und JavaScript ohne Build-Schritt.

| Datei | Inhalt |
|---|---|
| `daten.js` | Waffen, Truppen, Maschinen, FOB, Kampagne (`KS.CAMP`), Balance (`KS.EVEN`, `KS.NACH`), Länge der Gefechte (`KS.TTK`), Täuschkörper (`KS.FLARE`) |
| `sim.js` | Regeln, Flugverhalten, Computergegner; läuft auch ohne Bild |
| `sprites.js` | Bildverzeichnis und Rotormaße, erzeugt |
| `land.js` | gemalte Landschaft, Tageszeiten, Wetter |
| `bild.js` | Darstellung, Rotoren, Effekte, Kamera, Übersicht |
| `ton.js` | Ton, vollständig im Gerät erzeugt |
| `ui.js` | Menü, Hangar, Gefecht |
| `img/` | Bilder, aus den 3D-Modellen von Heiße Kufen gerendert |
| `werkzeug/` | Renderer für `img/` und `sprites.js` |
| `sw.js` | Offline-Cache; **`VERSION` bei jedem Update ändern** |

Tests: `node test/gefechte.js 6` (Fraktionen gegeneinander), `node test/kampagne.js 6` (alle Einsätze), `node test/einheiten.js` (jede Maschine einzeln auf Wirkung).

Schriften: B612 und Saira Condensed (SIL Open Font License).
