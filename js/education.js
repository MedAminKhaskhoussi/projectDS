const select = document.getElementById("Study");
const panels = document.querySelectorAll(".option");

select.addEventListener("change", function () {
  panels.forEach(function (panel) {
    panel.hidden = true;
  });
  const chosen = document.getElementById(select.value);
  if (chosen) {
    chosen.hidden = false;
  }
});