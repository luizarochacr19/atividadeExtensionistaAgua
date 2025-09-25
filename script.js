// Base de dados dos materiais
const materiais = {
  "Caderno (100 folhas)": 15,
  "Livro didático (200 páginas)": 30,
  "Pacote de folhas sulfite (500 folhas)": 75,
  "Lápis de madeira": 3,
  "Caixa de lápis de cor (12 unidades)": 35,
  "Caneta esferográfica": 7,
  "Borracha": 12,
  "Apontador de plástico": 5,
  "Régua de plástico (30 cm)": 8,
  "Tesoura escolar": 30,
  "Cola branca (90 g)": 10,
  "Mochila de poliéster": 2500,
  "Estojo de algodão": 2500,
  "Uniforme escolar de algodão (1 camiseta)": 2700,
  "Giz de cera (caixa 12 unid.)": 20,
  "Marcador (1 unidade)": 8
};

// Preencher tabela informativa
const tabela = document.getElementById("tabela-materiais");
for (const [nome, litros] of Object.entries(materiais)) {
  const row = `<tr><td>${nome}</td><td>${litros}</td></tr>`;
  tabela.insertAdjacentHTML("beforeend", row);
}

const itensContainer = document.getElementById("itens-container");

function criarItem() {
  const div = document.createElement("div");
  div.className = "box";

  const select = document.createElement("select");
  select.innerHTML = `<option value="">Selecione o material</option>`;
  for (const nome of Object.keys(materiais)) {
    select.innerHTML += `<option value="${nome}">${nome}</option>`;
  }

  const input = document.createElement("input");
  input.type = "number";
  input.min = "1";
  input.value = "1";

  div.appendChild(select);
  div.appendChild(input);
  itensContainer.appendChild(div);
}

function adicionarItem() {
  criarItem();
}

function calcularTotal() {
  let total = 0;
  const caixas = itensContainer.querySelectorAll("div");
  caixas.forEach(div => {
    const material = div.querySelector("select").value;
    const quantidade = parseInt(div.querySelector("input").value);
    if (material && quantidade > 0) {
      total += materiais[material] * quantidade;
    }
  });

  document.getElementById("resultado").style.display = "block";
  document.getElementById("resultado").innerText =
    "Consumo total estimado: " + total.toLocaleString() + " litros 💧";
  document.getElementById("btn-reset").style.display = "inline-block";
  document.getElementById("formulario").style.display = "none";
}

function novoCalculo() {
  itensContainer.innerHTML = "";
  adicionarItem();
  document.getElementById("resultado").style.display = "none";
  document.getElementById("btn-reset").style.display = "none";
  document.getElementById("formulario").style.display = "block";
}

// Inicia com um item
adicionarItem();
