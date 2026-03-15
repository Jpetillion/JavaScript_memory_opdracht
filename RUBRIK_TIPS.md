# JavaScript Memory Opdracht — Rubric en Code Tips

Dit document bevat:

* de **puntenverdeling (rubric)**
* **code tips per onderdeel** van de opdracht

De bedoeling is dat leerlingen hiermee **stapsgewijs naar een werkende oplossing** kunnen komen zonder dat de volledige code wordt weggegeven.

---

# Puntenverdeling (Rubric)

Totale score: **20 punten**

---

## 1. Arrays en basisdata (4 punten)

| Criteria                                      | Punten |
| --------------------------------------------- | ------ |
| Array met 5 items correct aangemaakt          | 1      |
| Nieuwe array met dubbele items (memory-paren) | 2      |
| Correct gebruik van `push()` en een loop      | 1      |

**Code tip**

Gebruik een loop om elk item twee keer toe te voegen:

```js
for (let i = 0; i < items.length; i++) {
  kaarten.push(items[i])
  kaarten.push(items[i])
}
```

---

## 2. Kaarten mengen (shuffle) (2 punten)

| Criteria                                  | Punten |
| ----------------------------------------- | ------ |
| Random index correct gegenereerd          | 1      |
| Twee kaarten correct van plaats gewisseld | 1      |

**Code tip**

```js
for (let i = kaarten.length - 1; i > 0; i--) {

  let randomIndex = Math.floor(Math.random() * (i + 1))

  let tijdelijk = kaarten[i]
  kaarten[i] = kaarten[randomIndex]
  kaarten[randomIndex] = tijdelijk

}
```

---

## 3. DOM manipulatie (4 punten)

| Criteria                                       | Punten |
| ---------------------------------------------- | ------ |
| `createElement` gebruikt om kaarten te maken   | 1      |
| `classList.add()` correct gebruikt             | 1      |
| `textContent` gebruikt om kaartinhoud te tonen | 1      |
| kaarten correct toegevoegd aan het spelbord    | 1      |

**Code tip**

```js
let kaart = document.createElement("div")

kaart.classList.add("kaart")
kaart.classList.add("verborgen")

kaart.textContent = kaarten[i]

spelbord.appendChild(kaart)
```

---

## 4. Click-events en interactie (4 punten)

| Criteria                                  | Punten |
| ----------------------------------------- | ------ |
| `addEventListener` correct gebruikt       | 1      |
| kaart wordt zichtbaar bij klik            | 1      |
| eerste en tweede kaart worden bijgehouden | 1      |
| klikken tijdelijk blokkeren wanneer nodig | 1      |

**Code tip**

```js
kaart.addEventListener("click", function() {

  kaart.classList.remove("verborgen")

})
```

Om bij te houden welke kaarten gekozen zijn:

```js
if (eersteKaart === null) {
  eersteKaart = kaart
} else {
  tweedeKaart = kaart
}
```

---

## 5. Match logica (4 punten)

| Criteria                               | Punten |
| -------------------------------------- | ------ |
| twee kaarten worden correct vergeleken | 1      |
| juiste match geeft punt                | 1      |
| foute match draait kaarten terug dicht | 1      |
| gevonden kaarten blijven zichtbaar     | 1      |

**Code tip**

Waarde vergelijken:

```js
eersteKaart.dataset.waarde === tweedeKaart.dataset.waarde
```

Bij geen match:

```js
setTimeout(function(){

  eersteKaart.classList.add("verborgen")
  tweedeKaart.classList.add("verborgen")

}, 1000)
```

---

## 6. Score en klikken (3 punten)

| Criteria                             | Punten |
| ------------------------------------ | ------ |
| klikken correct geteld               | 1      |
| score correct verhoogd               | 1      |
| score en klikken zichtbaar in de DOM | 1      |

**Code tip**

Klikken verhogen:

```js
aantalKlikken++
klikkenSpan.textContent = aantalKlikken
```

Score verhogen:

```js
score++
scoreSpan.textContent = score
```

---

## 7. Maximum aantal klikken (2 punten)

| Criteria                                     | Punten |
| -------------------------------------------- | ------ |
| maximum van 10 klikken correct gecontroleerd | 1      |
| duidelijke melding wanneer spel stopt        | 1      |

**Code tip**

```js
if (aantalKlikken >= 10) {
  melding.textContent = "Game over"
}
```

---

# Bonus: localStorage (2 extra punten)

| Criteria                                    | Punten |
| ------------------------------------------- | ------ |
| score correct opgeslagen                    | 1      |
| klikken correct opgeslagen en terug gelezen | 1      |

---

## Code tip: opslaan

```js
localStorage.setItem("score", score)
localStorage.setItem("klikken", aantalKlikken)
```

---

## Code tip: ophalen

```js
let vorigeScore = localStorage.getItem("score")
let vorigeKlikken = localStorage.getItem("klikken")
```

---

## Code tip: getallen maken

```js
let score = Number(localStorage.getItem("score"))
```

---

# Veelgemaakte fouten (handig bij verbeteren)

### 1. Dezelfde kaart twee keer kiezen

Leerlingen vergeten soms te controleren of een kaart al open is.

Tip:

```js
if (!kaart.classList.contains("verborgen")) {
  return
}
```

---

### 2. Kaarten blijven open bij verkeerde match

Dit gebeurt wanneer `setTimeout()` ontbreekt.

---

### 3. Geen reset van kaarten

Na een vergelijking moeten variabelen opnieuw leeg zijn:

```js
eersteKaart = null
tweedeKaart = null
```

---

### 4. Klikken niet blokkeren

Wanneer leerlingen te snel klikken kan de logica stukgaan.

Daarom gebruiken we vaak een variabele zoals:

```js
bezig = true
```

---

# Tip voor debuggen

Gebruik regelmatig:

```js
console.log()
```

bijvoorbeeld:

```js
console.log(eersteKaart)
console.log(tweedeKaart)
```

Zo kan je zien of de variabelen doen wat je verwacht.

---

# Extra uitdagingen (voor snelle leerlingen)

Mogelijke uitbreidingen:

* nieuw spel knop
* timer
* meer kaarten
* afbeeldingen gebruiken
* moeilijkheidsniveau kiezen

---

# Samenvatting

Voor een volledige oplossing moeten leerlingen aantonen dat ze:

* arrays begrijpen
* loops correct gebruiken
* DOM kunnen manipuleren
* click-events kunnen afhandelen
* eenvoudige spel-logica kunnen bouwen
* (optioneel) gegevens kunnen opslaan met `localStorage`

Deze opdracht combineert zo **meerdere basisconcepten van JavaScript in één praktisch project**.
