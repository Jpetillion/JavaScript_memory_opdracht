const spelbord = document.getElementById("spelbord");
const klikkenSpan = document.getElementById("klikken");
const scoreSpan = document.getElementById("score");
const melding = document.getElementById("melding");

const items = ["A", "B", "C", "D", "E"];
const kaarten = [];

// elk item 2 keer in de array steken
for (let i = 0; i < items.length; i++) {
  kaarten.push(items[i]);
  kaarten.push(items[i]);
}

// array mengen
for (let i = kaarten.length - 1; i > 0; i--) {
  let willekeurigGetal = Math.floor(Math.random() * (i + 1));

  let tijdelijk = kaarten[i];
  kaarten[i] = kaarten[willekeurigGetal];
  kaarten[willekeurigGetal] = tijdelijk;
}

let aantalKlikken = 0;
let score = 0;

let eersteKaart = null;
let tweedeKaart = null;

let bezig = false;

// vorige resultaten tonen uit localStorage
if (localStorage.getItem("vorigeScore") !== null) {
  let vorigeScore = localStorage.getItem("vorigeScore");
  let vorigeKlikken = localStorage.getItem("vorigeKlikken");

  melding.textContent = "Vorige score: " + vorigeScore + " | Vorige klikken: " + vorigeKlikken;
}

// kaarten maken
for (let i = 0; i < kaarten.length; i++) {
  const kaart = document.createElement("div");
  kaart.textContent = kaarten[i];
  kaart.classList.add("kaart");
  kaart.classList.add("verborgen");
  kaart.dataset.waarde = kaarten[i];

  kaart.addEventListener("click", function () {
    if (bezig === true) {
      return;
    }

    if (aantalKlikken >= 10) {
      melding.textContent = "Je mag niet meer klikken.";
      return;
    }

    if (kaart.classList.contains("gevonden")) {
      return;
    }

    if (!kaart.classList.contains("verborgen")) {
      return;
    }

    kaart.classList.remove("verborgen");

    aantalKlikken++;
    klikkenSpan.textContent = aantalKlikken;

    localStorage.setItem("vorigeKlikken", aantalKlikken);

    if (eersteKaart === null) {
      eersteKaart = kaart;
    } else {
      tweedeKaart = kaart;
      bezig = true;

      if (eersteKaart.dataset.waarde === tweedeKaart.dataset.waarde) {
        eersteKaart.classList.add("gevonden");
        tweedeKaart.classList.add("gevonden");

        score++;
        scoreSpan.textContent = score;
        localStorage.setItem("vorigeScore", score);

        eersteKaart = null;
        tweedeKaart = null;
        bezig = false;

        if (score === 5) {
          melding.textContent = "Proficiat! Alles gevonden.";
        }
      } else {
        setTimeout(function () {
          eersteKaart.classList.add("verborgen");
          tweedeKaart.classList.add("verborgen");

          eersteKaart = null;
          tweedeKaart = null;
          bezig = false;
        }, 1000);
      }
    }

    if (aantalKlikken >= 10 && score < 5) {
      melding.textContent = "Game over. Je hebt 10 keer geklikt.";
    }
  });

  spelbord.appendChild(kaart);
}