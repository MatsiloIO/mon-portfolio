const projets = [
  { nom: "Site méteo", lien: "#" },
  { nom: "App de tâches", lien: "#" },
];

const liste = document.getElementById("listes-projets");
projets.forEach((projet) => {
  const li = document.createElement("li");
  li.innerHTML = `<a href="${projet.lien}">${projet.nom}</a>`;
  liste.appendChild(li);
});
