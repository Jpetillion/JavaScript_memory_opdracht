# JavaScript Opdracht — Memory Spel

## Doel van de opdracht

In deze oefening bouw je stap voor stap een **Memory-spel** in JavaScript.

Je gebruikt:

* arrays
* loops
* DOM-manipulatie
* event listeners

Je maakt een spel waarbij:

* kaarten verborgen starten
* je op kaarten kan klikken
* je telkens **2 kaarten** mag openen
* gelijke kaarten **een punt geven**
* verschillende kaarten **terug dichtgaan**
* je **maximaal 10 keer mag klikken**

Wanneer je klaar bent, maak je een uitbreiding waarbij de **score en het aantal klikken worden opgeslagen in `localStorage`**.

---

# Stap 1 — HTML voorbereiden

Maak een eenvoudige HTML-pagina.

Die moet minstens bevatten:

* een titel
* een plaats waar je **het spelbord** kan tonen
* een plaats waar je **het aantal klikken** toont
* een plaats waar je **de score** toont
* een plaats waar je **meldingen** kan tonen

Tip: gebruik bijvoorbeeld een `<div>` voor het spelbord.

---

# Stap 2 — DOM-elementen ophalen

Gebruik JavaScript om de HTML-elementen op te halen die je nodig hebt.

Je zal onder andere nodig hebben:

* het spelbord
* het element waar het aantal klikken getoond wordt
* het element waar de score getoond wordt
* het element waar meldingen verschijnen

Gebruik hiervoor bijvoorbeeld:

* `getElementById`
* of `querySelector`

---

# Stap 3 — Items definiëren

Maak een **array met 5 items**.

Voorbeeldideeën:

* letters
* emoji's
* woorden
* symbolen

Voorbeeldstructuur:

```
items = [ ... ]
```

Deze items zullen later de inhoud van de kaarten worden.

---

# Stap 4 — Kaartenarray maken

Voor een memoryspel moet elk item **twee keer voorkomen**.

Maak daarom een **nieuwe array** waarin elk item uit `items` **twee keer wordt toegevoegd**.

Gebruik hiervoor:

* een `for`-loop
* `push()`

De nieuwe array bevat dus **10 kaarten**.

---

# Stap 5 — De kaarten mengen

Een memoryspel moet **willekeurig** zijn.

Meng daarom de kaarten zodat ze niet altijd in dezelfde volgorde staan.

Hiervoor kan je:

* een `for`-loop gebruiken
* een willekeurig getal genereren met `Math.random()`
* twee kaarten van plaats laten wisselen

Tip: wisselen van plaats gebeurt meestal via een **tijdelijke variabele**.

---

# Stap 6 — Spelvariabelen maken

Je hebt enkele variabelen nodig om de toestand van het spel te onthouden.

Denk aan:

* aantal klikken
* score
* eerste aangeklikte kaart
* tweede aangeklikte kaart
* een variabele die voorkomt dat je te snel blijft klikken

Voorbeeldidee:

```
let aantalKlikken = 0
let score = 0
```

---

# Stap 7 — Kaarten in de DOM zetten

Maak voor **elk element van de kaartenarray** een kaart in de DOM.

Dit gebeurt meestal met:

* `createElement`
* `appendChild`

Elke kaart moet:

* een CSS-klasse krijgen
* een **tekst** krijgen (het item)
* eerst **verborgen** zijn

Tip: gebruik een CSS-klasse zoals:

```
verborgen
```

Die maakt de tekst onzichtbaar.

---

# Stap 8 — De waarde van een kaart bewaren

Wanneer iemand op een kaart klikt, moet je weten **welke kaart dat is**.

Een handige manier is om de waarde van de kaart op te slaan in een **data-attribuut**.

Bijvoorbeeld:

```
dataset
```

Zo kan je later vergelijken of twee kaarten dezelfde waarde hebben.

---

# Stap 9 — Klik-events toevoegen

Elke kaart moet reageren wanneer de speler erop klikt.

Gebruik:

```
addEventListener("click", ...)
```

Wanneer een kaart wordt aangeklikt moet je:

1. controleren of klikken nog mag
2. de kaart zichtbaar maken
3. het aantal klikken verhogen
4. de klik registreren als **eerste kaart** of **tweede kaart**

---

# Stap 10 — Twee kaarten vergelijken

Wanneer er twee kaarten open liggen:

* vergelijk hun waarde
* zijn ze gelijk → punt
* zijn ze verschillend → draai ze terug dicht

De vergelijking kan bijvoorbeeld gebeuren met:

```
if (...)
```

Wanneer ze **niet gelijk zijn**, kan je de kaarten na korte tijd terug sluiten.

Tip:

```
setTimeout()
```

kan code **even uitstellen**.

---

# Stap 11 — Score en klikken tonen

Elke keer wanneer iets verandert in het spel moet je:

* het aantal klikken updaten
* de score updaten

Gebruik hiervoor:

```
textContent
```

---

# Stap 12 — Maximum aantal klikken

De speler mag maximaal **10 keer klikken**.

Controleer daarom bij elke klik:

* of het maximum al bereikt is
* zo ja → stop het spel

Je kan dan een melding tonen zoals:

```
Game over
```

---

# Stap 13 — Spel gewonnen?

Wanneer alle paren gevonden zijn:

* toon een boodschap
* stop het spel

---

# Stap 14 — Uitbreiding: localStorage

Nu gaan we de resultaten **opslaan in de browser**.

`localStorage` is een kleine opslagruimte van de browser.

Daar kan je tekst bewaren.

---

## Gegevens opslaan

Gebruik:

```
localStorage.setItem("naam", waarde)
```

Bijvoorbeeld:

```
localStorage.setItem("score", score)
```

---

## Gegevens lezen

Gebruik:

```
localStorage.getItem("naam")
```

Bijvoorbeeld:

```
localStorage.getItem("score")
```

---

## Tip

Alles in `localStorage` wordt als **tekst** opgeslagen.

Als je een getal nodig hebt, kan je het omzetten met:

```
Number(...)
```

---

# Stap 15 — Vorige resultaten tonen

Wanneer de pagina opent kan je controleren:

* staat er al iets in `localStorage`?

Zo ja:

* toon de vorige score
* toon het vorige aantal klikken

Dit kan als een bericht boven het spel.

---

# Extra uitdagingen (optioneel)

Als je klaar bent kan je nog uitbreiden:

* een **nieuw spel knop**
* een **timer**
* moeilijkheidsgraden (meer kaarten)
* afbeeldingen in plaats van tekst

---

# Wat wordt geëvalueerd

Je wordt beoordeeld op:

* correcte opbouw van arrays
* gebruik van loops
* DOM-manipulatie
* correcte spelwerking
* duidelijke en leesbare code

De uitbreiding met `localStorage` is een **extra uitdaging**.
