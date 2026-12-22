(function () {
  var status = document.getElementById("lesson-status");
  try {
    if (localStorage.getItem("peepalkatha.sampleLesson") === "completed") {
      status.textContent = "completed";
    }
  } catch (e) {}

  var pillars = [
    ["Body safety and boundaries", 1, 6],
    ["Safe people and strangers", 1, 6],
    ["Talking to parents", 0, 4],
    ["Feelings and confidence", 0, 6],
    ["Money", 0, 7],
    ["Time and screens", 0, 5],
    ["Friendship and online life", 0, 6],
    ["Practical life", 0, 8]
  ];
  var list = document.getElementById("progress-list");
  pillars.forEach(function (row) {
    var item = document.createElement("li");
    item.textContent = row[0] + ": " + row[1] + " of " + row[2] + " lessons";
    list.appendChild(item);
  });
})();
