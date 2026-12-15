let titre = document.getElementById("titre");
let prix = document.getElementById("prix");
let tva = document.getElementById("tva");
let ads = document.getElementById("ads");
let reduction = document.getElementById("reduction");
let total = document.getElementById("total");
let compte = document.getElementById("compte");
let categorie = document.getElementById("categorie");
let recherche = document.getElementById("recherche");
let tableBody = document.getElementById("tableBody");
let deleteAllProduct = document.getElementById("deleteAll");
let creer = document.getElementById("creer");

let indice;
let dataProd =loadData();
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
    return JSON.parse(data);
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
      <td>${p.categorie}</td>
      <td><button onclick="update(${i})">MODIFIER</button></td>
      <td><button onclick="deletData(${i})">SUPPRIMER</button></td>
    </tr>
  
  `;
}
function showData() {
  let table = "";
  for (let i = 0; i < dataProd.length; i++) {
    table = table + ligneHTML(dataProd[i], i);
  }
  tableBody.innerHTML = table;
  if (dataProd.length > 0) {
    deleteAllProduct.innerHTML = `
    <button onclick="deleteAll()" class="deleteAll btn"> SUPPRIMER TOUT LES PRODUITS (${dataProd.length}) </button>
    `;
  } else {
    deleteAllProduct.innerHTML = "";
  }
}

showData();
function creerProduit() {
  let produit = getData();
  console.log;
  if (creer.innerHTML == "CREER") {
    let n = Number(compte.value);
    if (n < 1 || n == "") {
      n = 1;
    }
    for (let i = 0; i < n; i++) {
      dataProd.push(produit);
    }
  } else {
    dataProd[indice] = produit;
    creer.innerHTML = "CREER";
    compte.style.display = "block";
  }
  showData();
  saveData();
  clearData();
}

function deletData(i){
  dataProd.splice(i,1);
  saveData()
  showData();
}

function deleteAll() {

    dataProd = [];

    localStorage.removeItem("product");

    showData();
}


function update(i) {

    titre.value = dataProd[i].titre;
    prix.value = dataProd[i].prix;
    tva.value = dataProd[i].tva;
    ads.value = dataProd[i].ads;
    reduction.value = dataProd[i].reduction;
    categorie.value = dataProd[i].categorie;

    getTotal();

    creer.innerHTML = "MODIFIER";

    compte.style.display = "none";

    indice = i;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


function getSearchMood(id) {

    if (id === "rechercheTitre") {

        searchMood = "titre";

        rechercher.placeholder = "Rechercher par titre";

    } else {

        searchMood = "categorie";

        rechercher.placeholder = "Rechercher par categorie";
    }

    rechercher.focus();

    rechercher.value = "";

    showData();
}


function searchData(value) {

    let tableau = "";

    for (let i = 0; i < dataProd.length; i++) {

        if (
            dataProd[i][searchMood]
                .toLowerCase()
                .includes(value.toLowerCase())
        ) {

            tableau += ligneHTML(dataProd[i], i);
        }
    }

    tableBody.innerHTML = tableau;
}

// Afficher les produits au démarrage
showData();