let titre = document.getElementById("titre");
let prix = document.getElementById("prix");
let tva = document.getElementById("tva");
let ads = document.getElementById("ads");
let reduction = document.getElementById("reduction");
let total = document.getElementById("total");
let compte = document.getElementById("compte");
let categorie = document.getElementById("categorie");
let recherche = document.getElementById("recherche");

let indice;
let dataProd = loadData();
let searchMood = "titre";

function getTotal() {
  let ttl =
    Number(prix.value) +
    Number(ads.value) +
    Number(tva.value) -
    Number(reduction.value);
  if (prix.value != "" && ttl >= 0) {
    total.innerHTML = ttl;
    total.style.backgroundColor = "rgb(73, 175, 64)";
  } else {
    total.innerHTML = "";
    total.style.backgroundColor = "rgb(252, 91, 91)";
  }
}
function loadData() {
  let data = localStorage.getItem("product");
  if (data !== null && data !== "[]") {
    return data;
  } else {
    return [];
  }
}

function saveData() {
  localStorage.setItem("product", JSON.stringify(dataProd));
}
function getData() {
  let produit = {
    titre: titre.value,
    prix: prix.value,
    tva: tva.value,
    ads: ads.value,
    reduction: reduction.value,
    total: total.innerHTML,
    compte: compte.value,
    categorie: categorie.value,
  };
  return produit;
}
function clearData() {
  titre.value = "";
  prix.value = "";
  tva.value = "";
  ads.value = "";
  reduction.value = "";
  compte.value = "";
  categorie.value = "";
  getTotal();
}
function ligneHTML(p, i) {
  return `
    <tr>
      <td>${i}</td>
      <td>${p.titre}</td>
      <td>${p.prix}</td>
      <td>${p.tva}</td>
      <td>${p.ads}</td>
      <td>${p.reduction}</td>
      <td>${p.total}</td>
      <td>${p.compte}</td>
      <td>${p.categorie}</td>
      <button onclick="update(${i})">MODIFIER</button>
      <button onclick="deletData(${i})">SUPPRIMER</button>
    </tr>
  
  `;
}
