(function () {
  var cards = [
    { text: "Your sister is planning a birthday surprise cake for Papa. She says: don't tell him till Sunday!", answer: "surprise", why: "Right. A surprise is happy and told soon." },
    { text: "An older boy gives you a cricket bat and says: come alone tomorrow, don't tell your parents.", answer: "secret", why: "Right to tell. Gifts + alone time + secrecy are the three warning signs." },
    { text: "Your friend shows you a drawing she made for your teacher's birthday next week.", answer: "surprise", why: "Right. Happy, harmless and told soon — a surprise." },
    { text: "Someone touches you in a way that feels wrong and says: this is our secret.", answer: "secret", why: "Right to tell at once. Secrets about touch must always be told." },
    { text: "Mummy is hiding a gift for Dadi's visit on Friday.", answer: "surprise", why: "Right. A happy surprise, told soon." },
    { text: "A person online asks for your photo and says: delete this chat, tell no one.", answer: "secret", why: "Right to tell. Secrets online must be told to parents at once." }
  ];
  var panel = document.getElementById("game-panel");
  var scoreEl = document.getElementById("game-score");
  var index = 0, score = 0;
  if (!panel) return;

  function render() {
    if (index >= cards.length) {
      panel.innerHTML = "<p><strong>Game complete.</strong> You scored " + score + " of " + cards.length + ".</p>" +
        "<p>Remember Katha's rule: surprises are happy and told soon. Secrets about gifts, meetings or touch must be told at once.</p>" +
        "<p>Now go and tell your parents what you learnt today.</p>" +
        '<p><button class="button" id="game-again" type="button">Play again</button></p>';
      scoreEl.textContent = "";
      document.getElementById("game-again").addEventListener("click", function () { index = 0; score = 0; render(); });
      return;
    }
    var card = cards[index];
    panel.innerHTML = "<p><strong>Card " + (index + 1) + " of " + cards.length + "</strong></p><p>" + card.text + "</p>" +
      '<p><button class="button" data-answer="surprise" type="button">🎁 Happy surprise</button> ' +
      '<button class="button button-secondary" data-answer="secret" type="button">🤫 Secret — must tell</button></p>' +
      '<p id="game-feedback" aria-live="polite"></p>';
    scoreEl.textContent = "Score: " + score;
    panel.querySelectorAll("button[data-answer]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var feedback = document.getElementById("game-feedback");
        if (btn.getAttribute("data-answer") === card.answer) {
          score += 1;
          feedback.innerHTML = "✅ " + card.why + ' <button class="button" id="game-next" type="button">Next card</button>';
        } else {
          feedback.innerHTML = "Katha says: think again. Is it happy and told soon, or about gifts, meetings or touch? " + card.why +
            ' <button class="button" id="game-next" type="button">Next card</button>';
        }
        panel.querySelectorAll("button[data-answer]").forEach(function (b) { b.disabled = true; });
        document.getElementById("game-next").addEventListener("click", function () { index += 1; render(); });
      });
    });
  }
  render();

  // Money counting and saving game
  var moneyPanel = document.getElementById("money-panel");
  if (moneyPanel) {
    var saved = 0, goal = 50;
    function renderMoney(msg) {
      var left = goal - saved;
      moneyPanel.innerHTML = "<p><strong>Bachat-peti: ₹" + saved + " of ₹" + goal + "</strong>" +
        (left > 0 ? " — ₹" + left + " more to count and save.</p>" : " — goal reached! 🎉</p>") +
        "<p>" + "🪙".repeat(Math.min(saved, 20)) + "</p>" +
        (msg ? "<p>" + msg + "</p>" : "") +
        (left > 0
          ? '<p><button class="button" data-coin="1" type="button">+ ₹1 coin</button> ' +
            '<button class="button" data-coin="2" type="button">+ ₹2 coin</button> ' +
            '<button class="button" data-coin="5" type="button">+ ₹5 coin</button> ' +
            '<button class="button button-secondary" data-coin="10" type="button">+ ₹10 note</button></p>'
          : '<p>Katha says: you counted, waited and saved. Now tell your parents your next goal.</p><p><button class="button" id="money-again" type="button">Save again</button></p>');
      moneyPanel.querySelectorAll("button[data-coin]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var coin = parseInt(btn.getAttribute("data-coin"), 10);
          var before = saved;
          saved = Math.min(goal, saved + coin);
          renderMoney("You counted: ₹" + before + " + ₹" + coin + " = ₹" + saved + ".");
        });
      });
      var again = document.getElementById("money-again");
      if (again) again.addEventListener("click", function () { saved = 0; renderMoney(""); });
    }
    renderMoney("");
  }

  var chantBtn = document.getElementById("chant-btn");
  if (chantBtn && "speechSynthesis" in window) {
    chantBtn.addEventListener("click", function () {
      window.speechSynthesis.cancel();
      var lines = [
        "Khushi chhupana uphaar hai, dukh chhupana bojh.",
        "Uphaar, akela, chuppi — teen sanket, turant batao!",
        "Katha kehti hai, sun lo baat.",
        "Maa Papa ko batao, yahi hai saath."
      ];
      lines.forEach(function (line) {
        var u = new SpeechSynthesisUtterance(line);
        u.lang = "hi-IN"; u.rate = 0.85; u.pitch = 1.05;
        window.speechSynthesis.speak(u);
      });
    });
  } else if (chantBtn) {
    chantBtn.disabled = true;
  }
})();
