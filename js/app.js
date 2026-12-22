(function () {
  var data = window.PEEPALKATHA;
  if (!data) return;

  // Pillars
  var pillarGrid = document.getElementById("pillar-grid");
  data.pillars.forEach(function (pillar) {
    var card = document.createElement("article");
    card.className = "pillar-card";
    card.innerHTML =
      '<div class="icon" aria-hidden="true"></div><h3></h3><p></p>';
    card.querySelector(".icon").textContent = pillar.icon;
    card.querySelector("h3").textContent = pillar.title;
    card.querySelector("p").textContent = pillar.text;
    pillarGrid.appendChild(card);
  });

  // Age-group tabs
  var tabs = document.querySelector(".age-tabs");
  var panel = document.getElementById("age-panel");

  function renderAgeGroup(group) {
    panel.innerHTML =
      "<h3></h3><p class='goal'></p><ul class='lesson-list'></ul>" +
      "<p class='parent-prompt'></p>";
    panel.querySelector("h3").textContent = group.label + " — " + group.title;
    panel.querySelector(".goal").textContent = group.goal;
    var list = panel.querySelector(".lesson-list");
    group.lessons.forEach(function (lesson) {
      var item = document.createElement("li");
      item.textContent = lesson;
      list.appendChild(item);
    });
    panel.querySelector(".parent-prompt").textContent = group.parentPrompt;
  }

  data.ageGroups.forEach(function (group, index) {
    var tab = document.createElement("button");
    tab.type = "button";
    tab.className = "age-tab";
    tab.role = "tab";
    tab.textContent = group.label;
    tab.setAttribute("aria-selected", index === 1 ? "true" : "false");
    tab.addEventListener("click", function () {
      tabs.querySelectorAll(".age-tab").forEach(function (t) {
        t.setAttribute("aria-selected", "false");
      });
      tab.setAttribute("aria-selected", "true");
      renderAgeGroup(group);
    });
    tabs.appendChild(tab);
  });

  // Default to the launch band, ages 8–11.
  renderAgeGroup(data.ageGroups[1]);

  // Waitlist demo form (no data leaves the page).
  var form = document.getElementById("waitlist-form");
  var note = document.getElementById("form-note");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    var values = new FormData(form);
    note.textContent =
      "Thank you, " + values.get("parentName") + ". You are signed up for ages " + values.get("ageGroup") +
      " in " + values.get("language") +
      ". (Demo only — connect a waitlist provider before launch.)";
    note.classList.add("success");
    form.reset();
  });
})();
