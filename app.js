var bulk = document.getElementById('bulk');
var loadBtn = document.getElementById('load');
var nextBtn = document.getElementById('next');
var showBtn = document.getElementById('show');
var knownBtn = document.getElementById('known');
var questionEl = document.getElementById('question');
var answerEl = document.getElementById('answer');
var statsEl = document.getElementById('stats');

var cards = [];
var current = null;
var knownCount = 0;

loadBtn.onclick = function () {
  cards = parseCards(bulk.value);
  knownCount = 0;
  current = null;
  updateStats();

  if (cards.length === 0) {
    questionEl.textContent = 'No valid cards. Use question|answer format.';
    answerEl.textContent = 'answer hidden';
    return;
  }

  drawRandom();
};

nextBtn.onclick = function () {
  if (cards.length === 0) return;
  drawRandom();
};

showBtn.onclick = function () {
  if (!current) return;
  answerEl.textContent = current.a;
};

knownBtn.onclick = function () {
  if (!current) return;

  cards = cards.filter(function (c) {
    return c.id !== current.id;
  });

  knownCount++;
  updateStats();

  if (cards.length === 0) {
    questionEl.textContent = 'All done. You cleared every card.';
    answerEl.textContent = 'nice work';
    current = null;
    return;
  }

  drawRandom();
};

function parseCards(text) {
  var lines = text.split('\n');
  var out = [];

  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (!line) continue;

    var parts = line.split('|');
    if (parts.length < 2) continue;

    var q = parts[0].trim();
    var a = parts.slice(1).join('|').trim();

    if (!q || !a) continue;

    out.push({ id: i + '-' + q, q: q, a: a });
  }

  return out;
}

function drawRandom() {
  var index = Math.floor(Math.random() * cards.length);
  current = cards[index];
  questionEl.textContent = current.q;
  answerEl.textContent = 'answer hidden';
}

function updateStats() {
  statsEl.textContent = 'Known: ' + knownCount + ' | Left: ' + cards.length;
}
