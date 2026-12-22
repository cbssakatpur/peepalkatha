(function () {
  var tabs = document.getElementById("band-tabs");
  var panel = document.getElementById("curriculum-panel");
  var bands = [
    { id: "4-7", label: "Ages 4–7" },
    { id: "8-11", label: "Ages 8–11" },
    { id: "12-16", label: "Ages 12–16" }
  ];
  var lessons = [];

  function render(bandId) {
    var inBand = lessons.filter(function (l) { return l.ageBand === bandId; });
    var pillars = [];
    inBand.forEach(function (l) {
      if (pillars.indexOf(l.pillar) === -1) pillars.push(l.pillar);
    });
    panel.innerHTML = "";
    var heading = document.createElement("h3");
    heading.textContent = inBand.length + " lessons";
    panel.appendChild(heading);
    pillars.forEach(function (pillar) {
      var h = document.createElement("h4");
      h.textContent = pillar;
      panel.appendChild(h);
      var list = document.createElement("ol");
      list.className = "lesson-list";
      inBand.filter(function (l) { return l.pillar === pillar; })
        .forEach(function (l) {
          var item = document.createElement("li");
          item.textContent = l.title + " · " + l.durationMinutes + " min";
          list.appendChild(item);
        });
      panel.appendChild(list);
    });
  }

  bands.forEach(function (band, index) {
    var tab = document.createElement("button");
    tab.type = "button";
    tab.className = "age-tab";
    tab.role = "tab";
    tab.textContent = band.label;
    tab.setAttribute("aria-selected", index === 1 ? "true" : "false");
    tab.addEventListener("click", function () {
      tabs.querySelectorAll(".age-tab").forEach(function (t) {
        t.setAttribute("aria-selected", "false");
      });
      tab.setAttribute("aria-selected", "true");
      render(band.id);
    });
    tabs.appendChild(tab);
  });

  fetch("../data/lessons.json")
    .then(function (r) { return r.json(); })
    .then(function (data) {
      lessons = data.lessons;
      render("8-11");
    })
    .catch(function () {
      panel.innerHTML = "<p>Curriculum data could not be loaded. If you opened this file directly, serve the folder with a local web server.</p>";
    });
})();
