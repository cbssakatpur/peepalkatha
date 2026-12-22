// Branching lesson engine prototype.
// Lesson content mirrors lessons/sample-lesson-ages-8-11-the-secret-that-must-be-told.md
(function () {
  var panel = document.getElementById("lesson-panel");
  if (!panel) return;

  var nodes = {
    start: {
      text: "Namaste, and welcome under the peepal tree. Today: Meera, who is ten, and a secret someone asked her to keep. Remember our rule — there are no secrets between you and your parents here.",
      choices: [{ label: "I'm ready", next: "story1" }]
    },
    story1: {
      text: "Meera loved cricket. One day Rohan, sixteen, from the next building said: “You are really good. I have a new bat at home. Come tomorrow, I will give it to you. But don't tell anyone. It will be our secret, okay?” Meera felt happy — and a small, strange feeling in her stomach. What should Meera do?",
      choices: [
        { label: "Go tomorrow and take the bat", next: "branchGift" },
        { label: "Tell her mother or father", next: "branchTell" },
        { label: "Say nothing and stop playing cricket", next: "branchStop" }
      ]
    },
    branchGift: {
      text: "A new bat is tempting. But notice three warning signs: a special gift, meeting alone, and a secret from parents. When those three come together, a safe adult is not behaving safely.",
      choices: [{ label: "So Meera should tell a parent", next: "story2" }]
    },
    branchStop: {
      text: "Stopping cricket punishes Meera for something that is not her fault — and Rohan might try the same trick with another child. Telling protects Meera and others too.",
      choices: [{ label: "So Meera should tell a parent", next: "story2" }]
    },
    branchTell: {
      text: "Yes. That is the brave and smart choice. Telling is not complaining. Telling is protecting.",
      choices: [{ label: "Continue the story", next: "story2" }]
    },
    story2: {
      text: "Meera told her mother everything. Her mother hugged her: “Thank you for telling me. A safe person never asks a child to keep a secret from parents.” Remember: surprises are happy and told soon. Secrets about gifts, meetings or touch must be told at once.",
      choices: [{ label: "Practise what to say", next: "practise" }]
    },
    practise: {
      text: "An unsafe person says: “Don't tell your parents. They won't understand. Only I understand you.” What do you answer?",
      choices: [
        { label: "“No. I tell my parents everything.”", next: "rule" },
        { label: "Say nothing and walk away quietly", next: "practiseHint" }
      ]
    },
    practiseHint: {
      text: "Walking away is good. Saying the rule out loud is even stronger, and telling a parent afterwards completes it.",
      choices: [{ label: "“No. I tell my parents everything.”", next: "rule" }]
    },
    rule: {
      text: "Strong. Three warning signs to remember: 1) Special gifts — “only for you”. 2) Alone time — “come alone”. 3) Secrets — “don't tell your parents”. If you see even one, tell a parent or trusted adult. Keep telling until someone helps. It is never your fault.",
      choices: [{ label: "Finish with this week's task", next: "task" }]
    },
    task: {
      text: "This week's task: tell your parents the names of your three safe people, and ask: “If I tell you something scary, will you listen first and not get angry?” That conversation is the real lesson. Well done today.",
      choices: [{ label: "Play again", next: "start" }]
    }
  };

  function render(id) {
    var node = nodes[id];
    panel.innerHTML = "<p class='lesson-text'></p><div class='hero-actions lesson-choices'></div>";
    panel.querySelector(".lesson-text").textContent = node.text;
    var wrap = panel.querySelector(".lesson-choices");
    node.choices.forEach(function (choice) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "button";
      button.textContent = choice.label;
      button.addEventListener("click", function () {
        if (choice.next === "task") {
          try { localStorage.setItem("peepalkatha.sampleLesson", "completed"); } catch (e) {}
        }
        render(choice.next);
      });
      wrap.appendChild(button);
    });
  }

  var langMap = { hinglish: "hi-IN", hi: "hi-IN", gbm: "hi-IN", kfy: "hi-IN", mr: "mr-IN", kn: "kn-IN", bho: "hi-IN", pa: "pa-IN", ta: "ta-IN", ml: "ml-IN", bn: "bn-IN", te: "te-IN", ar: "ar-SA", en: "en-IN" };
  var narrateBtn = document.getElementById("narrate-btn");
  var langSelect = document.getElementById("lesson-language");
  if (narrateBtn && "speechSynthesis" in window) {
    narrateBtn.addEventListener("click", function () {
      var textEl = panel.querySelector(".lesson-text");
      if (!textEl) return;
      window.speechSynthesis.cancel();
      var utterance = new SpeechSynthesisUtterance(textEl.textContent);
      utterance.lang = langMap[langSelect ? langSelect.value : "en"] || "en-IN";
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    });
  } else if (narrateBtn) {
    narrateBtn.disabled = true;
    narrateBtn.textContent = "Narration not supported in this browser";
  }

  render("start");
})();
