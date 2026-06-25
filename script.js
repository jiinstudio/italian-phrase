const phrases = [
  { it: "Ciao!", en: "Hello! / Hi!" },
  { it: "Buongiorno!", en: "Good morning!" },
  { it: "Buonasera!", en: "Good evening!" },
  { it: "Come stai?", en: "How are you?" },
  { it: "Sto bene, grazie!", en: "I'm fine, thanks!" },
  { it: "Grazie mille!", en: "Thanks a lot!" },
  { it: "Prego!", en: "You're welcome! / Please." },
  { it: "Per favore", en: "Please" },
  { it: "Mi scusi", en: "Excuse me" },
  { it: "Scusa", en: "Sorry" },
  { it: "Non capisco", en: "I don't understand" },
  { it: "Parli inglese?", en: "Do you speak English?" },
  { it: "Come ti chiami?", en: "What's your name?" },
  { it: "Piacere!", en: "Nice to meet you!" },
  { it: "Quanto costa?", en: "How much does it cost?" },
  { it: "Dov'è il bagno?", en: "Where's the bathroom?" },
  { it: "Che bello!", en: "How beautiful! / How cool!" },
  { it: "Andiamo!", en: "Let's go!" },
  { it: "Buon appetito!", en: "Enjoy your meal!" },
  { it: "Salute!", en: "Cheers!" },
  { it: "Va bene", en: "It's okay / Fine" },
  { it: "Non lo so", en: "I don't know" },
  { it: "Aiuto!", en: "Help!" },
  { it: "A presto!", en: "See you soon!" },
  { it: "A domani!", en: "See you tomorrow!" },
  { it: "Buonanotte!", en: "Good night!" },
  { it: "Mi dispiace", en: "I'm sorry" },
  { it: "Certo!", en: "Sure! / Of course!" },
  { it: "Magari!", en: "If only! / Maybe!" },
  { it: "Boh!", en: "Dunno! (casual)" },
];

const phraseEl = document.getElementById("phrase");
const translationEl = document.getElementById("translation");

let currentIndex = Math.floor(Math.random() * phrases.length);

function render() {
  const { it, en } = phrases[currentIndex];
  phraseEl.textContent = it;
  translationEl.textContent = en;
}

function showRandomPhrase() {
  let index;
  do {
    index = Math.floor(Math.random() * phrases.length);
  } while (index === currentIndex && phrases.length > 1);
  currentIndex = index;
  render();
}

function showNextPhrase() {
  currentIndex = (currentIndex + 1) % phrases.length;
  render();
}

function showPrevPhrase() {
  currentIndex = (currentIndex - 1 + phrases.length) % phrases.length;
  render();
}

document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    showRandomPhrase();
  } else if (e.code === "ArrowRight") {
    e.preventDefault();
    showNextPhrase();
  } else if (e.code === "ArrowLeft") {
    e.preventDefault();
    showPrevPhrase();
  }
});

render();
