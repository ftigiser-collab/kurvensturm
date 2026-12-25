// Kufensturm — Regeldaten: Fraktionen, Waffen, Truppen, Maschinen, Basis, Kampagne
// Ableger von „Heiße Kufen“: gleiche Einheiten, aber zwei Seiten auf einer Linie
'use strict';
const KS = {};
KS.VERSION = 1;

// Drei erfundene Söldnerfraktionen. c = Teamfarbe
KS.TEAMS = [
  { id: 'nord', name: 'Nordstern', c: '#4aa3ff', call: 'Polar', text: 'Schnelle, moderne Flotte: Kipprotor, fliegender Kran, Panzerjäger.' },
  { id: 'karsk', name: 'Karsk', c: '#ff5a43', call: 'Wolga', text: 'Groß, gepanzert, viel Feuer: Hind, Hokum und der riesige Halo.' },
  { id: 'falk', name: 'Falkenried', c: '#ffc53d', call: 'Falke', text: 'Günstig und flink: Huey, BO 105, Tiger und Wiesel aus dem Laderaum.' }
];

// Waffen: r Reichweite in Metern, cd Pause, n Schüsse je Feuerstoß, acc Trefferchance,
// d Schaden je Treffer gegen [Infanterie, leichte Ziele, Panzerung, Luft], sp Sprengradius, v Fluggeschwindigkeit
KS.W = {
  rifle:  { r: 24, cd: 1.5, n: 3, acc: .5, d: [11, 3, 0, 1.2], snd: 'rifle' },
  carb:   { r: 20, cd: 1.9, n: 3, acc: .45, d: [10, 2, 0, 1], snd: 'rifle' },
  mg:     { r: 27, cd: 1.5, n: 6, acc: .4, d: [10, 5, .5, 2.4], snd: 'mg' },
  sniper: { r: 41, cd: 3.4, n: 1, acc: .78, d: [95, 14, 1, 8], snd: 'sniper' },
  rpg:    { r: 30, cd: 7, n: 1, acc: .8, d: [34, 200, 215, 85], proj: 'rocket', v: 40, sp: 2.6, min: 3, pref: 'h' },
  manpad: { r: 52, cd: 11, n: 1, acc: .85, d: [0, 0, 0, 125], proj: 'sam', v: 52, air: 1 },
  hmg:    { r: 31, cd: 1.25, n: 5, acc: .46, d: [14, 13, 3, 6], snd: 'hmg' },
  ac20:   { r: 34, cd: 1.3, n: 4, acc: .52, d: [19, 26, 11, 8], snd: 'ac' },
  ac30:   { r: 36, cd: 1.3, n: 4, acc: .52, d: [23, 36, 21, 10], snd: 'ac', sp: 1.4 },
  cannon: { r: 43, cd: 5, n: 1, acc: .86, d: [70, 290, 270, 0], proj: 'shell', v: 105, sp: 4 },
  samv:   { r: 56, cd: 8, n: 2, salvo: .45, acc: .88, d: [0, 0, 0, 82], proj: 'sam', v: 50, air: 1 },
  how:    { r: 92, min: 22, cd: 7.5, n: 1, acc: 1, d: [85, 120, 70, 0], proj: 'arc', v: 36, sp: 7, spread: 6 },
  // Bordwaffen
  door:   { r: 27, cd: 1.1, n: 6, acc: .36, d: [10, 5, .5, 3], snd: 'mg' },
  mini:   { r: 33, cd: .95, n: 9, acc: .38, d: [10, 6, .6, 5], snd: 'mini' },
  chain:  { r: 40, cd: 1.35, n: 5, acc: .5, d: [25, 32, 16, 15], snd: 'ac', sp: 1.6 },
  hrock:  { r: 42, cd: 6, n: 6, acc: 1, d: [42, 75, 42, 0], proj: 'rocket', v: 52, sp: 3.4, spread: 4, salvo: .13 },
  atgm:   { r: 56, cd: 5.5, n: 1, acc: .92, d: [50, 330, 420, 130], proj: 'atgm', v: 44, sp: 2.4, pref: 'h' },
  aam:    { r: 105, cd: 2.6, n: 1, acc: .92, d: [0, 0, 0, 300], proj: 'sam', v: 85, air: 1 },
  bofors: { r: 90, cd: 3.4, n: 4, salvo: .17, acc: 1, d: [50, 72, 42, 0], proj: 'shell', v: 120, sp: 3.6, spread: 3.4 },
  gat25:  { r: 90, cd: 3.8, n: 34, acc: 1, d: [11, 12, 3, 0], sp: 1.9 },
  how105: { r: 90, cd: 5.5, n: 1, acc: 1, d: [110, 240, 200, 0], proj: 'shell', v: 105, sp: 8, spread: 2.5 },
  strafe: { r: 60, cd: 9, n: 1, acc: 1, d: [58, 150, 130, 0], sp: 2.4 },
  bombs:  { r: 60, cd: 9, n: 1, acc: 1, d: [150, 260, 210, 0], sp: 9 },
  napalm: { r: 60, cd: 9, n: 1, acc: 1, d: [70, 110, 60, 0], sp: 5, fire: 5 },
  rockets:{ r: 60, cd: 9, n: 1, acc: 1, d: [60, 105, 70, 0], sp: 4.6 },
  cluster:{ r: 60, cd: 9, n: 1, acc: 1, d: [52, 70, 48, 0], sp: 4.4 },
  // Schiffe
  bac:    { r: 40, cd: 1.15, n: 5, acc: .42, d: [11, 15, 5, 5], snd: 'ac' },
  bmis:   { r: 72, min: 18, cd: 12, n: 1, acc: 1, d: [30, 175, 130, 0], proj: 'atgm', v: 46, sp: 3 },
  sart:   { r: 900, cd: 9, n: 1, acc: 1, d: [74, 110, 64, 0], proj: 'arc', sp: 6 },
  cruise: { r: 900, cd: 9, n: 1, acc: 1, d: [210, 460, 430, 0], sp: 10 },
  torp:   { r: 900, cd: 9, n: 1, acc: 1, d: [0, 160, 160, 0], sp: 4 },
  brand:  { r: 900, cd: 9, n: 1, acc: 1, d: [70, 190, 240, 0], sp: 6 },
  // Basis
  mort:   { r: 74, min: 16, cd: 7.5, n: 1, acc: 1, d: [58, 58, 28, 0], proj: 'arc', v: 34, sp: 5, spread: 4.5, mort: 1 },
  sam:    { r: 62, cd: 6.8, n: 2, salvo: .5, acc: .9, d: [0, 0, 0, 92], proj: 'sam', v: 54, air: 1 },
  turret: { r: 33, cd: 1.15, n: 5, acc: .48, d: [13, 12, 2.5, 5], snd: 'hmg' },
  tow:    { r: 48, cd: 8, n: 1, acc: .9, d: [30, 260, 250, 0], proj: 'atgm', v: 44, sp: 2.4, pref: 'h' },
  hqgun:  { r: 38, cd: 1.2, n: 5, acc: .44, d: [15, 15, 5, 7], snd: 'hmg' }
};

// Truppen am Boden: cl i Infanterie, l leicht, h gepanzert. val = Kopfgeld, len in Metern
KS.U = {
  rifle:  { name: 'Schützen', gr: 2, cl: 'i', hp: 100, sp: 4.2, w: ['rifle'], k: 1, val: 14, m: 'rifle' },
  mg:     { name: 'MG', gr: 1, cl: 'i', hp: 105, sp: 3.8, w: ['mg'], k: 1, val: 18, m: 'mg' },
  at:     { name: 'Panzerabwehr', cl: 'i', hp: 95, sp: 3.9, w: ['rpg', 'carb'], k: 1, val: 20, m: 'tube' },
  aa:     { name: 'Flugabwehr', cl: 'i', hp: 95, sp: 3.9, w: ['manpad', 'carb'], k: 1, val: 20, m: 'tube' },
  sniper: { name: 'Scharfschützen', cl: 'i', hp: 80, sp: 3.9, w: ['sniper'], k: 1, val: 24, m: 'sniper' },
  medic:  { name: 'Sanitäter', cl: 'i', hp: 100, sp: 4.5, w: ['carb'], k: 1, val: 20, m: 'med' },
  buggy:  { name: 'Buggy', cl: 'l', hp: 260, sp: 9, w: ['hmg'], k: 2, val: 60, len: 3.6 },
  jeep:   { name: 'Geländewagen', cl: 'l', hp: 430, sp: 7.5, w: ['hmg'], k: 2, val: 80, len: 4.8 },
  wiesel: { name: 'Wiesel', cl: 'h', hp: 430, sp: 6.8, w: ['ac20'], k: 2, val: 90, len: 3.6 },
  apc:    { name: 'Radpanzer', cl: 'h', hp: 900, sp: 6.2, w: ['ac30'], k: 3, val: 150, len: 7 },
  tank:   { name: 'Luftlandepanzer', cl: 'h', hp: 1250, sp: 5.2, w: ['cannon', 'mg'], k: 3, val: 190, len: 6.6 },
  samp:   { name: 'SAM-Panzer', cl: 'l', hp: 520, sp: 6.4, w: ['samv', 'mg'], k: 2, val: 120, len: 4.6 },
  how:    { name: 'Haubitze', cl: 'l', hp: 260, sp: 0, w: ['how'], k: 1, val: 110, len: 6 },
  truck:  { name: 'Lkw', cl: 'l', hp: 3500, sp: 2.7, w: [], k: 0, val: 34, len: 7 },
  turm:   { name: 'Geschützturm', cl: 'l', hp: 460, sp: 0, w: ['turret'], k: 1, val: 48, len: 2.8 },
  rturm:  { name: 'Raketenturm', cl: 'l', hp: 420, sp: 0, w: ['tow'], k: 1, val: 62, len: 2.8 },
  depot:  { name: 'Nachschub', cl: 'l', hp: 320, sp: 0, w: [], k: 0, val: 26, len: 2.8 },
  pat:    { name: 'Schnellboot', cl: 'l', hp: 420, sp: 6, w: ['bac', 'bmis'], k: 2, val: 80, len: 28, boat: 1 },
  usv:    { name: 'Brander', cl: 'l', hp: 90, sp: 13, w: [], k: 0, val: 24, len: 9, boat: 1 },
  kiste:  { name: 'Baucontainer', cl: 'l', hp: 300, sp: 0, w: [], k: 0, val: 40, len: 5.6 },
  // feste Anlagen
  hq:     { name: 'Hauptbasis', cl: 'l', hp: 3000, sp: 0, w: ['hqgun', 'sam'], k: 0, val: 0, len: 26, fix: 1 },
  fob:    { name: 'FOB', cl: 'l', hp: 1500, sp: 0, w: [], k: 0, val: 90, len: 18, fix: 1 },
  moerser:{ name: 'Mörser', cl: 'l', hp: 420, sp: 0, w: ['mort'], k: 0, val: 48, len: 3.6, fix: 1 },
  sam:    { name: 'SAM-Werfer', cl: 'l', hp: 560, sp: 0, w: ['sam'], k: 0, val: 55, len: 4.6, fix: 1 },
  werfer: { name: 'Werfer', cl: 'l', hp: 440, sp: 0, w: [], k: 0, val: 58, len: 4, fix: 1 },
  drohne: { name: 'Drohnenstation', cl: 'l', hp: 420, sp: 0, w: [], k: 0, val: 42, len: 3.4, fix: 1 },
  pad:    { name: 'Helipad', cl: 'l', hp: 700, sp: 0, w: [], k: 0, val: 36, len: 14, fix: 1 }
};
// Schiffsartillerie, Marschflugkörper und Flugzeugschläge laufen über act

// Maschinen. role T Transport, K Kampfhubschrauber, M Rettung, F Flugzeug, S Marine (nur an der Küste)
// st = nach wie vielen Kampagnensiegen verfügbar, turn = Wartung in Sekunden, fl = Täuschkörper, R = Platzbedarf
KS.A = {
  // ---- Nordstern
  bird: { t: 0, name: 'Little Bird', role: 'T', st: 0, hp: 190, sp: 52, cost: 130, turn: 11, R: 5, load: [{ n: 'Stoßtrupp', g: { rifle: 3, mg: 1 } }, { n: 'Panzerjäger', g: { at: 3, rifle: 1 }, c: 20 }, { n: 'Scharfschützen', g: { sniper: 3, medic: 1 }, c: 25 }], txt: 'Klein und schnell. Der Trupp sitzt außen auf den Bänken und ist sofort unten.' },
  hawk: { t: 0, name: 'Black Hawk', role: 'T', st: 0, hp: 380, sp: 45, cost: 250, turn: 15, R: 9, w: ['door'], load: [{ n: 'Stoßtrupp', g: { rifle: 5, mg: 2, medic: 1 } }, { n: 'Panzerjäger', g: { at: 4, rifle: 3, medic: 1 }, c: 30 }, { n: 'Fliegerfäuste', g: { aa: 4, rifle: 4 }, c: 35 }, { n: 'Buggy am Haken', v: ['buggy'], sling: 1, c: 40 }], txt: 'Arbeitstier mit Bordschützen an beiden Türen.' },
  kiowa: { t: 0, name: 'Kiowa', role: 'K', st: 0, hp: 230, sp: 46, cost: 260, turn: 18, R: 7, w: ['hmg', 'atgm'], stay: 30, txt: 'Leichter Aufklärer mit Mastvisier. Billig und lästig.' },
  dustoff: { t: 0, name: 'Dustoff', role: 'M', st: 0, hp: 420, sp: 48, cost: 110, turn: 24, R: 9, txt: 'Holt Verwundete ab und versorgt alle im Umkreis. Jede Rettung bringt Geld.' },
  kmax: { t: 0, name: 'K-MAX', role: 'T', st: 0, hp: 250, sp: 42, cost: 170, turn: 14, R: 7, load: [{ n: 'Geschützturm', v: ['turm'], sling: 1 }, { n: 'Raketenturm', v: ['rturm'], sling: 1, c: 45 }, { n: 'Nachschub', v: ['depot'], sling: 1, c: -40 }], txt: 'Lastdrohne ohne Pilot, zwei Rotoren greifen ineinander. Stellt automatische Geschütztürme oder Nachschub ab.' },
  viper: { t: 0, name: 'Viper', role: 'K', st: 1, hp: 400, sp: 48, cost: 430, turn: 26, R: 9, w: ['chain', 'hrock'], stay: 34, txt: 'Schmal, wendig, viele Raketen gegen Infanterie.' },
  osprey: { t: 0, name: 'Osprey', role: 'T', st: 2, hp: 430, sp: 66, cost: 370, turn: 22, R: 12, load: [{ n: 'Sturmzug', g: { rifle: 7, mg: 3, medic: 2 } }, { n: 'Panzerjäger', g: { at: 5, rifle: 6, medic: 1 }, c: 40 }, { n: 'Buggy + Trupp', g: { rifle: 3, medic: 1 }, v: ['buggy'], c: 30 }], txt: 'Kipprotor: fliegt wie ein Flugzeug an und landet wie ein Hubschrauber.' },
  warthog: { t: 0, name: 'Warthog', role: 'F', st: 3, hp: 620, sp: 78, cost: 390, turn: 30, fl: 2, w: ['strafe'], act: 'gun', txt: 'Zieht mit der Bordkanone eine Schneise durch das Ziel.' },
  pat0: { t: 0, name: 'S-Boote', role: 'S', st: 5, cost: 240, turn: 30, w: ['bac', 'bmis'], act: 'boats', txt: 'Zwei Schnellboote mit Bordkanone und Raketen. Sie fahren vor der Küste mit und beschießen das Ufer.' },
  art0: { t: 0, name: 'Zerstörer', role: 'S', st: 5, cost: 320, turn: 32, w: ['sart'], act: 'art', txt: 'Schiffsartillerie: zehn Granaten auf das Zielgebiet.' },
  chinook: { t: 0, name: 'Chinook', role: 'T', st: 5, hp: 600, sp: 42, cost: 480, turn: 26, R: 13, w: ['door'], load: [{ n: 'Sturmzug', g: { rifle: 8, mg: 3, at: 2, medic: 1 } }, { n: 'Geländewagen + Trupp', g: { rifle: 4, at: 2 }, v: ['jeep'], c: 30 }, { n: 'Haubitze am Haken', g: { rifle: 4 }, v: ['how'], sling: 1, c: 40 }], txt: 'Zwei Rotoren, große Heckrampe, viel Platz.' },
  apache: { t: 0, name: 'Apache', role: 'K', st: 4, hp: 540, sp: 42, cost: 580, turn: 32, R: 10, w: ['chain', 'atgm'], stay: 40, txt: 'Panzerjäger mit Bordkanone und Lenkraketen.' },
  falcon: { t: 0, name: 'Falcon', role: 'F', st: 6, hp: 330, sp: 105, cost: 320, turn: 28, fl: 2, w: ['aam'], act: 'cap', stay: 24, ammo: 4, txt: 'Jagdflugzeug. Räumt den Luftraum über der Front.' },
  crane: { t: 0, name: 'Skycrane', role: 'T', st: 7, hp: 520, sp: 36, cost: 560, turn: 30, R: 12, load: [{ n: 'Radpanzer am Haken', v: ['apc'], sling: 1 }, { n: 'Panzer am Haken', v: ['tank'], sling: 1, c: 110 }, { n: 'SAM-Panzer am Haken', v: ['samp'], sling: 1, c: -40 }], txt: 'Fliegender Kran. Setzt schweres Gerät direkt in der Landezone ab.' },
  lcac0: { t: 0, name: 'LCAC', role: 'S', st: 7, hp: 620, sp: 27, cost: 560, turn: 34, R: 9, act: 'boot', load: [{ n: 'Panzer + Geländewagen', v: ['tank', 'jeep'] }, { n: 'Zwei Radpanzer', v: ['apc', 'apc'], c: 40 }], txt: 'Luftkissenboot. Fährt direkt auf den Strand und bringt schweres Gerät.' },
  hornet: { t: 0, name: 'Hornet', role: 'F', st: 7, hp: 430, sp: 92, cost: 390, turn: 20, fl: 2, w: ['bombs'], act: 'bomb', nb: 4, txt: 'Trägerjet für alles. Legt vier Bomben ins Ziel.' },
  growler: { t: 0, name: 'Growler', role: 'F', st: 8, hp: 420, sp: 92, cost: 270, turn: 32, fl: 2, act: 'jam', stay: 19, txt: 'Störjet. Solange er kreist, ist die gegnerische Flugabwehr unter ihm blind.' },
  tomcat: { t: 0, name: 'Tomcat', role: 'F', st: 8, hp: 380, sp: 108, cost: 330, turn: 18, fl: 2, w: ['aam'], act: 'cap', stay: 24, ammo: 5, txt: 'Schwenkflügler. Räumt den Luftraum über der Front.' },
  comanche: { t: 0, name: 'Comanche', role: 'K', st: 9, hp: 370, sp: 54, cost: 540, turn: 30, R: 9, w: ['chain', 'atgm'], stay: 36, stl: 0.5, txt: 'Tarnhubschrauber. Die Flugabwehr erfasst ihn erst auf halbe Entfernung, Waffen liegen im Rumpf.' },
  hercules: { t: 0, name: 'Hercules', role: 'F', st: 9, hp: 700, sp: 62, cost: 620, turn: 38, fl: 2, act: 'drop', load: [{ n: 'Fallschirmjäger', g: { rifle: 9, mg: 3, at: 3, medic: 1 } }, { n: 'Zwei Geländewagen', g: { rifle: 4 }, v: ['jeep', 'jeep'], c: 30 }], txt: 'Setzt Truppen und Fahrzeuge am Fallschirm vor der Landezone ab.' },
  cru0: { t: 0, name: 'Tomahawk', role: 'S', st: 10, cost: 380, turn: 36, w: ['cruise'], act: 'cruise', txt: 'Marschflugkörper. Ein einziger, sehr schwerer Treffer auf das wertvollste Ziel.' },
  sub0: { t: 0, name: 'U-Boot', role: 'S', st: 10, cost: 360, turn: 44, w: ['torp'], act: 'sub', txt: 'Taucht vor der Küste auf und schießt zwei Torpedos auf die gegnerische Hafenbasis.' },
  usv0: { t: 0, name: 'Brander', role: 'S', st: 10, cost: 230, turn: 36, w: ['brand'], act: 'usv', txt: 'Drei unbemannte Sprengboote rasen auf gegnerische Boote zu, sonst auf die Hafenbasis.' },
  spectre: { t: 0, name: 'Spectre', role: 'F', st: 11, hp: 680, sp: 58, cost: 720, turn: 48, fl: 2, w: ['gat25', 'bofors', 'how105'], act: 'orbit', stay: 20, txt: 'Kreist über der Front: Gatling, Schnellfeuerkanone und Haubitze. Hilflos gegen Jäger.' },
  // ---- Karsk
  hoplite: { t: 1, name: 'Hoplite', role: 'T', st: 0, hp: 250, sp: 44, cost: 170, turn: 12, R: 7, load: [{ n: 'Stoßtrupp', g: { rifle: 4, mg: 1, medic: 1 } }, { n: 'Panzerjäger', g: { at: 3, rifle: 3 }, c: 20 }, { n: 'Fliegerfäuste', g: { aa: 3, rifle: 3 }, c: 25 }], txt: 'Alter, zäher Kleintransporter.' },
  helix: { t: 1, name: 'Helix', role: 'T', st: 0, hp: 440, sp: 44, cost: 270, turn: 16, R: 8, w: ['door'], load: [{ n: 'Stoßtrupp', g: { rifle: 5, mg: 2, medic: 1 } }, { n: 'Panzerjäger', g: { at: 4, rifle: 3, medic: 1 }, c: 30 }, { n: 'Geländewagen am Haken', v: ['jeep'], sling: 1, c: 60 }], txt: 'Zwei Rotoren übereinander, kein Heckrotor. Zäh und zuverlässig.' },
  hip: { t: 1, name: 'Hip', role: 'T', st: 0, hp: 520, sp: 42, cost: 390, turn: 20, R: 11, w: ['hrock'], load: [{ n: 'Sturmzug', g: { rifle: 8, mg: 3, at: 2, medic: 1 } }, { n: 'Panzerjäger', g: { at: 5, rifle: 6, medic: 1 }, c: 40 }, { n: 'Geländewagen + Trupp', g: { rifle: 5, medic: 1 }, v: ['jeep'], c: 40 }], txt: 'Transporter mit Raketenbehältern. Schießt sich den Weg selbst frei.' },
  hipmed: { t: 1, name: 'Sanitäts-Hip', role: 'M', st: 0, hp: 520, sp: 42, cost: 120, turn: 26, R: 11, txt: 'Fliegendes Lazarett. Holt Verwundete ab und versorgt alle im Umkreis.' },
  termit: { t: 1, name: 'Termit', role: 'T', st: 0, hp: 300, sp: 38, cost: 175, turn: 15, R: 7, load: [{ n: 'Geschützturm', v: ['turm'], sling: 1 }, { n: 'Raketenturm', v: ['rturm'], sling: 1, c: 45 }, { n: 'Nachschub', v: ['depot'], sling: 1, c: -40 }], txt: 'Lastdrohne ohne Pilot. Robust, langsam, bringt Geschütztürme oder Nachschub an die Front.' },
  hind: { t: 1, name: 'Hind', role: 'K', st: 2, hp: 640, sp: 48, cost: 570, turn: 30, R: 10, w: ['mini', 'hrock'], stay: 30, load: [{ n: 'Stoßtrupp', g: { rifle: 4, mg: 1, medic: 1 } }, { n: 'Panzerjäger', g: { at: 3, rifle: 3 }, c: 20 }], txt: 'Setzt erst einen Trupp ab und bleibt dann als Kampfhubschrauber.' },
  frog: { t: 1, name: 'Frogfoot', role: 'F', st: 1, hp: 600, sp: 82, cost: 380, turn: 30, fl: 2, w: ['rockets'], act: 'rock', txt: 'Erdkampfflugzeug mit ganzen Raketensalven.' },
  pat1: { t: 1, name: 'Tarantul', role: 'S', st: 5, cost: 270, turn: 30, w: ['bac', 'bmis'], act: 'boats', txt: 'Zwei Schnellboote mit Bordkanone und Raketen. Sie fahren vor der Küste mit und beschießen das Ufer.' },
  art1: { t: 1, name: 'Kreuzer', role: 'S', st: 5, cost: 340, turn: 32, w: ['sart'], act: 'art', txt: 'Raketenkreuzer mit schwerer Artillerie: zehn Granaten auf das Zielgebiet.' },
  havoc: { t: 1, name: 'Havoc', role: 'K', st: 4, hp: 580, sp: 42, cost: 520, turn: 30, R: 10, w: ['chain', 'atgm'], stay: 36, txt: 'Schwer gepanzerter Panzerjäger.' },
  fulcrum: { t: 1, name: 'Fulcrum', role: 'F', st: 3, hp: 350, sp: 105, cost: 320, turn: 28, fl: 2, w: ['aam'], act: 'cap', stay: 24, ammo: 4, txt: 'Jagdflugzeug. Räumt den Luftraum über der Front.' },
  halo: { t: 1, name: 'Halo', role: 'T', st: 7, hp: 980, sp: 36, cost: 740, turn: 36, R: 16, load: [{ n: 'Radpanzer + Trupp', g: { rifle: 6, medic: 1 }, v: ['apc'] }, { n: 'Panzer', g: { rifle: 3 }, v: ['tank'], c: 60 }, { n: 'Zwei SAM-Panzer', v: ['samp', 'samp'], c: 30 }], txt: 'Der größte Hubschrauber im Spiel. Schluckt einen ganzen Panzer.' },
  lcac1: { t: 1, name: 'Zubr', role: 'S', st: 7, hp: 820, sp: 25, cost: 640, turn: 38, R: 11, act: 'boot', load: [{ n: 'Zwei Radpanzer', v: ['apc', 'apc'] }, { n: 'Panzer + SAM-Panzer', v: ['tank', 'samp'], c: 20 }], txt: 'Luftkissenboot. Fährt direkt auf den Strand und bringt schweres Gerät.' },
  fencer: { t: 1, name: 'Fencer', role: 'F', st: 6, hp: 420, sp: 98, cost: 480, turn: 36, fl: 2, w: ['bombs'], act: 'bomb', nap: 1, txt: 'Bomber. Legt einen Feuerteppich quer über die Front.' },
  fencerf: { t: 1, name: 'Fencer-F', role: 'F', st: 8, hp: 440, sp: 94, cost: 280, turn: 34, fl: 2, act: 'jam', stay: 20, txt: 'Störjet auf Basis der Fencer. Solange er kreist, ist die gegnerische Flugabwehr unter ihm blind.' },
  geist: { t: 1, name: 'Geist', role: 'K', st: 8, hp: 420, sp: 50, cost: 560, turn: 31, R: 9, w: ['chain', 'hrock'], stay: 34, stl: 0.52, txt: 'Schwarzer Tarnhubschrauber mit Koaxialrotor. Die Flugabwehr erfasst ihn erst auf halbe Entfernung.' },
  candid: { t: 1, name: 'Candid', role: 'F', st: 9, hp: 760, sp: 70, cost: 700, turn: 42, fl: 2, act: 'drop', load: [{ n: 'Luftlandepanzer + Trupp', g: { rifle: 5, at: 2 }, v: ['apc'] }, { n: 'Fallschirmjäger', g: { rifle: 11, mg: 3, at: 3, medic: 1 }, c: -30 }], txt: 'Vierstrahliger Transporter. Wirft gepanzerte Fahrzeuge am Fallschirm ab.' },
  cru1: { t: 1, name: 'Kalibr', role: 'S', st: 10, cost: 380, turn: 36, w: ['cruise'], act: 'cruise', txt: 'Marschflugkörper. Ein einziger, sehr schwerer Treffer auf das wertvollste Ziel.' },
  sub1: { t: 1, name: 'U-Boot', role: 'S', st: 10, cost: 360, turn: 44, w: ['torp'], act: 'sub', txt: 'Taucht vor der Küste auf und schießt zwei Torpedos auf die gegnerische Hafenbasis.' },
  usv1: { t: 1, name: 'Brander', role: 'S', st: 10, cost: 240, turn: 36, w: ['brand'], act: 'usv', txt: 'Drei unbemannte Sprengboote rasen auf gegnerische Boote zu, sonst auf die Hafenbasis.' },
  hokum: { t: 1, name: 'Hokum', role: 'K', st: 11, hp: 480, sp: 50, cost: 540, turn: 28, R: 9, w: ['chain', 'hrock', 'atgm'], stay: 34, txt: 'Koaxialrotor, extrem wendig, alle drei Waffenarten.' },
  // ---- Falkenried
  gazelle: { t: 2, name: 'Gazelle', role: 'T', st: 0, hp: 180, sp: 54, cost: 110, turn: 9, R: 6, load: [{ n: 'Scharfschützen', g: { sniper: 3 } }, { n: 'Panzerjäger', g: { at: 3 }, c: 15 }, { n: 'Spähtrupp', g: { rifle: 2, medic: 1 }, c: -10 }], txt: 'Winzig und billig, dreht im Handumdrehen um.' },
  huey: { t: 2, name: 'Huey', role: 'T', st: 0, hp: 330, sp: 42, cost: 185, turn: 11, R: 8, w: ['door'], load: [{ n: 'Stoßtrupp', g: { rifle: 5, mg: 2, medic: 1 } }, { n: 'Panzerjäger', g: { at: 4, rifle: 3, medic: 1 }, c: 30 }, { n: 'Fliegerfäuste', g: { aa: 4, rifle: 4 }, c: 35 }], txt: 'Der Teppichklopfer. Günstig, schnell wieder da, Bordschützen an den Türen.' },
  bo105: { t: 2, name: 'BO 105', role: 'K', st: 0, hp: 220, sp: 48, cost: 270, turn: 17, R: 7, w: ['atgm'], stay: 30, far: 1, txt: 'Lauert auf Abstand und trifft Panzer mit Lenkraketen.' },
  christoph: { t: 2, name: 'Christoph', role: 'M', st: 0, hp: 340, sp: 54, cost: 90, turn: 20, R: 7, txt: 'Rettungshubschrauber. Holt Verwundete ab und versorgt alle im Umkreis.' },
  kolibri: { t: 2, name: 'Kolibri', role: 'T', st: 0, hp: 220, sp: 44, cost: 155, turn: 12, R: 7, load: [{ n: 'Geschützturm', v: ['turm'], sling: 1 }, { n: 'Raketenturm', v: ['rturm'], sling: 1, c: 45 }, { n: 'Nachschub', v: ['depot'], sling: 1, c: -40 }], txt: 'Lastdrohne nach altem Flettner-Prinzip. Günstig, bringt Geschütztürme oder Nachschub.' },
  lynx: { t: 2, name: 'Lynx', role: 'K', st: 1, hp: 340, sp: 58, cost: 380, turn: 22, R: 8, w: ['hmg', 'hrock'], stay: 28, load: [{ n: 'Stoßtrupp', g: { rifle: 3, mg: 1 } }, { n: 'Panzerjäger', g: { at: 3, rifle: 1 }, c: 20 }], txt: 'Schnellster Kampfhubschrauber. Setzt einen kleinen Trupp ab und bleibt.' },
  nh90: { t: 2, name: 'NH90', role: 'T', st: 3, hp: 480, sp: 48, cost: 345, turn: 19, R: 10, load: [{ n: 'Sturmzug', g: { rifle: 7, mg: 3, medic: 2 } }, { n: 'Panzerjäger', g: { at: 5, rifle: 6, medic: 1 }, c: 40 }, { n: 'Buggy + Trupp', g: { rifle: 5, medic: 1 }, v: ['buggy'], c: 25 }], txt: 'Moderner Transporter mit Heckrampe und guten Täuschkörpern.' },
  alpha: { t: 2, name: 'Alpha Jet', role: 'F', st: 2, hp: 330, sp: 90, cost: 270, turn: 22, fl: 1, w: ['rockets'], act: 'rock', small: 1, txt: 'Leichter Jet mit einer schnellen Raketensalve.' },
  pat2: { t: 2, name: 'Gepard', role: 'S', st: 5, cost: 210, turn: 30, w: ['bac', 'bmis'], act: 'boats', txt: 'Zwei Schnellboote mit Bordkanone und Raketen. Sie fahren vor der Küste mit und beschießen das Ufer.' },
  art2: { t: 2, name: 'Fregatte', role: 'S', st: 5, cost: 310, turn: 30, w: ['sart'], act: 'art', txt: 'Schiffsartillerie: zehn Granaten auf das Zielgebiet.' },
  stallion: { t: 2, name: 'Stallion', role: 'T', st: 5, hp: 700, sp: 42, cost: 490, turn: 25, R: 12, w: ['door'], load: [{ n: 'Zwei Wiesel', v: ['wiesel', 'wiesel'] }, { n: 'Wiesel + SAM-Panzer', v: ['wiesel', 'samp'], c: 40 }, { n: 'Sturmzug', g: { rifle: 8, mg: 3, at: 2, medic: 1 } }, { n: 'Haubitze am Haken', g: { rifle: 4 }, v: ['how'], sling: 1 }], txt: 'CH-53: bringt zwei Wiesel im Laderaum.' },
  tiger: { t: 2, name: 'Tiger', role: 'K', st: 4, hp: 500, sp: 46, cost: 500, turn: 28, R: 9, w: ['chain', 'hrock', 'atgm'], stay: 36, txt: 'Schlanker Allrounder mit drei Waffenarten.' },
  typhoon: { t: 2, name: 'Eurofighter', role: 'F', st: 6, hp: 340, sp: 112, cost: 330, turn: 28, fl: 2, w: ['aam'], act: 'cap', stay: 24, ammo: 4, txt: 'Jagdflugzeug. Räumt den Luftraum über der Front.' },
  harrier: { t: 2, name: 'Harrier', role: 'F', st: 7, hp: 380, sp: 84, cost: 300, turn: 14, fl: 2, R: 8, w: ['rockets'], act: 'rock', txt: 'Senkrechtstarter mit einer Raketensalve.' },
  lcac2: { t: 2, name: 'Hovercraft', role: 'S', st: 7, hp: 560, sp: 29, cost: 520, turn: 32, R: 9, act: 'boot', load: [{ n: 'Drei Wiesel', v: ['wiesel', 'wiesel', 'wiesel'] }, { n: 'Radpanzer + SAM-Panzer', v: ['apc', 'samp'], c: 20 }], txt: 'Luftkissenboot. Fährt direkt auf den Strand und bringt schweres Gerät.' },
  rafale: { t: 2, name: 'Rafale', role: 'F', st: 8, hp: 350, sp: 110, cost: 330, turn: 18, fl: 2, w: ['aam'], act: 'cap', stay: 24, ammo: 4, txt: 'Trägerjäger. Räumt den Luftraum über der Front.' },
  ecr: { t: 2, name: 'ECR', role: 'F', st: 8, hp: 430, sp: 98, cost: 260, turn: 31, fl: 2, act: 'jam', stay: 18, txt: 'Tornado mit Störsendern. Solange er kreist, ist die gegnerische Flugabwehr unter ihm blind.' },
  kauz: { t: 2, name: 'Kauz', role: 'K', st: 9, hp: 340, sp: 52, cost: 500, turn: 27, R: 9, w: ['chain', 'atgm'], stay: 34, stl: 0.48, txt: 'Leise wie sein Namensvetter. Die Flugabwehr erfasst ihn erst auf halbe Entfernung.' },
  transall: { t: 2, name: 'Transall', role: 'F', st: 9, hp: 600, sp: 58, cost: 530, turn: 34, fl: 1, act: 'drop', load: [{ n: 'Fallschirmjäger', g: { rifle: 9, mg: 3, at: 2, medic: 1 } }, { n: 'Drei Wiesel', v: ['wiesel', 'wiesel', 'wiesel'], c: 90 }], txt: 'Propellertransporter. Setzt Fallschirmjäger oder Wiesel vor der Landezone ab.' },
  cru2: { t: 2, name: 'NSM', role: 'S', st: 10, cost: 370, turn: 36, w: ['cruise'], act: 'cruise', txt: 'Marschflugkörper. Ein einziger, sehr schwerer Treffer auf das wertvollste Ziel.' },
  sub2: { t: 2, name: 'U-Boot', role: 'S', st: 10, cost: 340, turn: 42, w: ['torp'], act: 'sub', txt: 'Taucht vor der Küste auf und schießt zwei Torpedos auf die gegnerische Hafenbasis.' },
  usv2: { t: 2, name: 'Brander', role: 'S', st: 10, cost: 220, turn: 34, w: ['brand'], act: 'usv', txt: 'Drei unbemannte Sprengboote rasen auf gegnerische Boote zu, sonst auf die Hafenbasis.' },
  tornado: { t: 2, name: 'Tornado', role: 'F', st: 11, hp: 440, sp: 108, cost: 460, turn: 34, fl: 2, w: ['cluster'], act: 'cluster', txt: 'Tiefflieger. Legt einen Teppich aus kleinen Sprengkörpern.' },
};
for (const k in KS.A) KS.A[k].id = k;
KS.fleet = t => Object.values(KS.A).filter(a => a.t === t);
KS.heads = l => l ? Object.entries(l.g || {}).reduce((s, [k, n]) => s + n * KS.U[k].k, 0) + (l.v || []).reduce((s, v) => s + KS.U[v].k, 0) : 0;
// Schadensfaktor: kleiner heißt längere Gefechte
KS.TTK = { boden: .74, luft: .86, bau: .92, hq: 1 };
// Täuschkörper: jeder Hubschrauber hat n Salven, dazwischen cd Sekunden Pause. Eine Salve lenkt on Sekunden lang alle Raketen ab
KS.FLARE = { n: 2, cd: 4.5, on: 1.5, d: 30 };
KS.MAXD = 11;        // Plätze im Geschwader, dazu kommt die FOB
// Freie Ladungen je Stufe: zwei von Anfang an, mit jeder Stufe eine mehr
KS.loads = (a, lv) => Math.min((a.load || []).length, lv + 1);
KS.CAP = 42;         // Köpfe je Seite
KS.ROLE = { T: 'Transport', K: 'Kampfhubschrauber', M: 'Rettung', F: 'Flugzeuge', S: 'Marine' };

// Ausbaustufen einer Maschine: je Stufe mehr Trefferpunkte und Schaden (auch für die Truppe an Bord), kürzere Wartung
KS.LV = { max: 5, hp: .1, dmg: .1, turn: .07 };
KS.price = a => a.st || a.cost > 400 ? Math.round(a.cost * .75 / 10) * 10 : 0;
KS.upCost = (a, lv) => Math.round((60 + a.cost * .32) * (1 + (lv - 1) * .75) / 10) * 10;

// FOB: Module mit Preis je Stufe im Gefecht, Bauzeit, Lage relativ zur Mitte (nach vorn positiv), st = Kampagnensiege
KS.FOB = { cost: 320, t: 9, turn: 20, heli: ['crane', 'helix', 'stallion'], back: .4 };
KS.BAU = {
  ausbau: { name: 'Ausbau', cost: [260], t: 9, st: 4, txt: 'Schutzwall und Türme, Platz für alle Module' },
  moerser: { name: 'Mörser', cost: [170, 170], t: 6, u: 'moerser', x: 15.5, st: 2, txt: 'Feuert auf Trupps in Reichweite' },
  sam: { name: 'SAM-Werfer', kurz: 'SAM', cost: [180, 180], t: 6, u: 'sam', x: 21.5, st: 3, txt: 'Lenkraketen gegen Hubschrauber und Jets' },
  pad: { name: 'Helipad', cost: [190, 180], t: 7, u: 'pad', x: -24, st: 4, txt: 'Hubschrauber: schnellere Wartung, bleiben länger' },
  werfer: { name: 'Werfer', cost: [260, 220], t: 7, u: 'werfer', x: -14.5, st: 6, txt: 'Raketensalve auf den größten Pulk' },
  drohne: { name: 'Drohne', cost: [190, 190], t: 6, u: 'drohne', x: 28, st: 8, txt: 'Deine Leute treffen besser, Stufe 2 wirft Granaten' }
};
KS.FOBK = ['moerser', 'sam', 'pad', 'werfer', 'drohne'];
// Nachschub: mehr Einkommen im Gefecht
KS.NACH = { cost: [140, 220, 320, 440, 580], add: 4.2, base: 15 };

// Feinabgleich der Fraktionen über das Einkommen
KS.EVEN = [[1.085, 1.045, .895], [1.13, 1.02, .885]]; // Land, Küste
// Dauerhafter Ausbau der Heimatbasis im Hangar
KS.HEIM = {
  hq: { name: 'Hauptbasis', txt: 'Mehr Trefferpunkte für die Hauptbasis', eff: l => `+${l * 12} %`, max: 5, cost: [120, 200, 300, 420, 560] },
  geld: { name: 'Kriegskasse', txt: 'Mehr Geld zu Beginn', eff: l => `+${l * 50} $`, max: 5, cost: [100, 170, 260, 370, 500] },
  ink: { name: 'Nachschub', txt: 'Mehr Einkommen im Gefecht', eff: l => `+${l * 4} %`, max: 5, cost: [160, 260, 380, 520, 680] },
  fob: { name: 'Pioniere', txt: 'FOB und Module: mehr Trefferpunkte und Schaden', eff: l => `+${l * 10} %`, max: 5, cost: [140, 220, 320, 440, 580] }
};

KS.MAPS = {
  tal: { name: 'Flusstal', th: 'tal' }, wueste: { name: 'Wadi', th: 'wueste' }, winter: { name: 'Winterpass', th: 'winter' }, stadt: { name: 'Großstadt', th: 'tal', city: 1 },
  insel: { name: 'Insel', th: 'tal', sea: 1 }, golf: { name: 'Golf', th: 'wueste', sea: 1 }, eis: { name: 'Eismeer', th: 'winter', sea: 1 }, skyline: { name: 'Skyline', th: 'tal', sea: 1, city: 1 }
};
KS.WET = { tag: 'Tag', abend: 'Abend', nacht: 'Nacht', regen: 'Regen', sturm: 'Sturm' };
// Nacht und Wetter verkürzen die Reichweite der Flugabwehr
KS.WXA = { tag: 1, abend: 1, nacht: .8, regen: .9, sturm: .75 };
KS.MODES = {
  sturm: { name: 'Sturm', txt: 'Zerstöre die gegnerische Hauptbasis.' },
  halten: { name: 'Stellung', txt: 'Halte deine Basis, bis die Zeit um ist.' },
  konvoi: { name: 'Konvoi', txt: 'Fünf Lkw fahren zum Ziel, drei müssen ankommen.' },
  evak: { name: 'Rettung', txt: 'Fliege die eingeschlossenen Trupps mit dem Rettungshubschrauber aus.' }
};
KS.DIFF = [
  { name: 'Leicht', inc: .62, think: 5, sloppy: .4, hp: .85 },
  { name: 'Mittel', inc: .92, think: 3, sloppy: .15, hp: 1 },
  { name: 'Schwer', inc: 1.16, think: 1.8, sloppy: .03, hp: 1.1 }
];
KS.LEN = { kurz: 230, mittel: 300, lang: 380 };

// Kampagne: zwölf Einsätze je Fraktion. f = welcher der beiden Gegner, L = Streckenlänge,
// ai: Einkommen, Bedenkzeit, Nachlässigkeit; lv = Ausbaustufe des Gegners; slots = Plätze im Geschwader
KS.CAMP = [
  { name: 'Erste Kufen', map: 'tal', wet: 'tag', mode: 'sturm', f: 0, L: 210, hp: .5, ai: [.4, 6, .45], lv: 1, slots: 5, txt: 'Der Gegner ist schwach. Schick Trupps, bis seine Basis fällt.' },
  { name: 'Am Fluss', map: 'tal', wet: 'abend', mode: 'halten', f: 1, L: 220, t: 170, ai: [.85, 4, .25], lv: 1, slots: 6, txt: 'Sie kommen in Wellen. Halte die Basis knapp drei Minuten.' },
  { name: 'Vorposten', map: 'wueste', wet: 'tag', mode: 'sturm', f: 0, L: 270, hp: .7, ai: [.6, 4.3, .28], lv: 1, slots: 7, fob: 1, txt: 'Lange Strecke. Setz eine FOB, dann landet die Truppe weiter vorn.' },
  { name: 'Eiserne Straße', map: 'wueste', wet: 'abend', mode: 'konvoi', f: 1, L: 290, t: 420, ai: [.68, 4, .25], lv: 1, slots: 8, fob: 1, txt: 'Fünf Lkw müssen durch. Räum die Straße vor ihnen frei.' },
  { name: 'Niemand bleibt', map: 'winter', wet: 'tag', mode: 'evak', f: 0, L: 290, t: 420, ai: [.82, 3.6, .2], lv: 2, slots: 8, fob: 1, txt: 'Drei Trupps sitzen fest. Hol mindestens zehn Leute heraus.' },
  { name: 'Kaltes Wasser', map: 'insel', wet: 'tag', mode: 'sturm', f: 1, L: 290, hp: .85, ai: [.68, 3.6, .22], lv: 2, slots: 9, fob: 1, txt: 'Erster Einsatz an der Küste. Ab jetzt hilft die Marine.' },
  { name: 'Straßenschlucht', map: 'stadt', wet: 'nacht', mode: 'sturm', f: 0, L: 300, hp: .9, ai: [.86, 3, .16], lv: 2, slots: 10, fob: 1, txt: 'Nachts durch die Stadt. Die Flugabwehr sieht schlechter, auf beiden Seiten.' },
  { name: 'Brückenkopf', map: 'winter', wet: 'sturm', mode: 'halten', f: 1, L: 250, t: 270, ai: [1.12, 2.7, .12], lv: 3, slots: 10, fob: 1, txt: 'Schneesturm und viereinhalb Minuten Dauerangriff.' },
  { name: 'Langer Weg', map: 'golf', wet: 'abend', mode: 'konvoi', f: 0, L: 350, t: 500, ai: [.62, 3.1, .18], lv: 3, slots: 11, fob: 1, txt: 'Die Küstenstraße ist lang und der Gegner gut gerüstet.' },
  { name: 'Letzter Flug', map: 'stadt', wet: 'regen', mode: 'evak', f: 1, L: 330, t: 460, ai: [1, 2.5, .1], lv: 3, slots: 11, fob: 1, txt: 'Drei Trupps in der Stadt, Regen, überall Flugabwehr.' },
  { name: 'Eismeer', map: 'eis', wet: 'nacht', mode: 'sturm', f: 0, L: 350, hp: 1.1, ai: [.98, 2.3, .08], lv: 4, slots: 11, fob: 1, txt: 'Eine volle Flotte auf beiden Seiten. Verlier die FOB nicht.' },
  { name: 'Letzter Hafen', map: 'skyline', wet: 'sturm', mode: 'sturm', f: 1, L: 380, hp: 1.35, ai: [1.03, 2.1, .06], lv: 4, slots: 11, fob: 1, txt: 'Der letzte Hafen des Gegners. Er setzt alles ein, was er hat.' }
];
// Sold für einen Sieg; Sterne: gewonnen, Basis über 60 %, Zeit unter Vorgabe
KS.sold = (i, stars) => 170 + i * 45 + stars * 50;
KS.PAR = { sturm: L => 150 + L * .62 };
if (typeof module !== 'undefined') { globalThis.KS = KS; module.exports = KS }
