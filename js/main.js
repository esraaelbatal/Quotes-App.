
const quotes = [
  { text: "Do not take life too seriously. You will not get out alive.", author: "-- Elbert Hubbard" },
  { text: "It's not what happens to you, but how you react to it that matters.", author: "-- Epictetus" },
  { text: "The best revenge is massive success.", author: "-- Frank Sinatra" },
  { text: "You miss 100% of the shots you don't take.", author: "-- Wayne Gretzy" }
];

const btn = document.getElementById("new-quote");
const quoteBox = document.getElementById("quote");

let lastIndex = -1; 

function getRandomQuote() {
  let i;
  do {
    i = Math.floor(Math.random() * quotes.length);
  } while (i === lastIndex && quotes.length > 1);
  lastIndex = i;
  return quotes[i];
}

function showQuote() {

  btn.classList.remove("btn-primary");
  btn.classList.add("btn-active");
  quoteBox.classList.remove("hidden");

  const q = getRandomQuote();
  quoteBox.innerHTML = `${q.text}<br><span style="font-weight:bold;">${q.author}</span>`;
}

btn.addEventListener("click", showQuote);
