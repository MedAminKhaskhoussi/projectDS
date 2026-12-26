document.getElementById("quiz").addEventListener("submit", function (event) {
  event.preventDefault();

  let score = 0;
  const fieldsets = document.querySelectorAll("fieldset");
  fieldsets.forEach(function (fieldset) {
    const chosen = fieldset.querySelector("input:checked");
    const good = fieldset.querySelector(".good");
    const bad = fieldset.querySelector(".bad");
    good.hidden = true;
    bad.hidden = true;

    if (chosen.value === "yes") {
      score = score + 1;
      good.hidden = false;
    } else {
      bad.hidden = false;
    }
  });

  document.getElementById("result").textContent = "Your score: " + score + " / " + fieldsets.length;
});

document.getElementById("quiz").addEventListener("reset", function () {
  document.querySelectorAll(".good, .bad").forEach(function (line) {
    line.hidden = true;
  });
  document.getElementById("result").textContent = "";
});