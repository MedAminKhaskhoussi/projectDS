document.getElementById("contact").addEventListener("submit", function (event) {
  const sujet = document.getElementById("sujet").value;
  const texte = document.getElementById("message").value+document.getElementById("nom").value;
  window.location.href = "mailto:mohamed.amin.khaskhoussi@gmail.com?subject=" +encodeURIComponent(sujet) + "&body="+encodeURIComponent(texte);
});