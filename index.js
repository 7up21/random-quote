function randomQuote() {
  var quote = [
    "Be yourself; everyone else is already taken.",
    "So many books, so little time.",
    "A room without books is like a body without a soul.",
    "You only live once, but if you do it right, once is enough.",
    "Be the change that you wish to see in the world.",
    "In three words I can sum up everything I've learned about life: it goes on.",
    "If you tell the truth, you don't have to remember anything.",
    "To live is the rarest thing in the world. Most people exist, that is all.",
    "A friend is someone who knows all about you and still loves you.",
    "Always forgive your enemies; nothing annoys them so much",
  ];

  var quoteOwner = [
    "― Oscar Wilde",
    "― Frank Zappa",
    "― Marcus Tullius Cicero",
    "― Mae West",
    "― Mahatma Gandhi",
    "― Robert Frost",
    "― Mark Twain",
    "― Oscar Wilde",
    "― Elbert Hubbard",
    "― Oscar Wilde",
  ];

  var index = Math.floor(Math.random() * 10);

  document.getElementById("quotePhrase").innerHTML = quote[index];
  document.getElementById("quoteGuy").innerHTML = quoteOwner[index];
}

// resources

// https://www.youtube.com/watch?v=UZqSpuUJPa0&t=46s

