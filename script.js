const grade = document.getElementById("grade");
const vazio = document.getElementById("vazio");
const busca = document.getElementById("busca");
const filtroMarca = document.getElementById("filtro-marca");
const filtroCor = document.getElementById("filtro-cor");
const ordenar = document.getElementById("ordenar");
const botaoLimpar = document.getElementById("limpar-filtros");

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatarKm(valor) {
  return valor.toLocaleString("pt-BR") + " km";
}

function criarCard(carro) {
  const card = document.createElement("article");
  card.className = "card";

  const fotoHtml = carro.foto
    ? `<img src="${carro.foto}" alt="${carro.marca} ${carro.modelo}"
         onerror="this.replaceWith(Object.assign(document.createElement('p'),
           {className:'placeholder-txt', textContent:'📷 adicione a foto em ${carro.foto}'}))">`
    : `<p class="placeholder-txt">📷 adicione uma foto em cars.js</p>`;

  card.innerHTML = `
    <div class="card-foto">
      ${fotoHtml}
      <span class="placa">${carro.ano} · ${formatarKm(carro.km)}</span>
    </div>
    <div class="card-info">
      <span class="card-marca">${carro.marca}</span>
      <h3 class="card-modelo">${carro.modelo}</h3>
      <div class="card-specs">
        <span>${carro.cambio}</span>
        <span>${carro.combustivel}</span>
         <span>${carro.cor}</span>
      </div>
      <div class="card-rodape">
        <span class="etiqueta">${formatarPreco(carro.preco)}</span>
        <a class="card-btn" href="https://wa.me/5500000000000" target="_blank" rel="noopener">consultar</a>
      </div>
    </div>
  `;
  return card;
}

function renderizar() {
  const termo = busca.value.trim().toLowerCase();
  const marca = filtroMarca.value;
  const ordem = ordenar.value;
  let lista = CARROS.filter((carro) => {
     const combinaTermo = `${carro.marca} ${carro.modelo}`.toLowerCase().includes(termo);
     const combinaMarca = marca === "" || carro.marca === marca;
     const combinaCor = filtroCor.value === "" || carro.cor === filtroCor.value;
     return combinaTermo && combinaMarca && combinaCor;
   });

  if (ordem === "preco-asc") lista.sort((a, b) => a.preco - b.preco);
  if (ordem === "preco-desc") lista.sort((a, b) => b.preco - a.preco);
  if (ordem === "ano-desc") lista.sort((a, b) => b.ano - a.ano);

  grade.innerHTML = "";
  lista.forEach((carro) => grade.appendChild(criarCard(carro)));

  vazio.hidden = lista.length !== 0;
}
function limparFiltros() {
  busca.value = "";
  filtroMarca.value = "";
  filtroCor.value = "";
  ordenar.value = "";
  renderizar();
}

busca.addEventListener("input", renderizar);
filtroMarca.addEventListener("change", renderizar);
ordenar.addEventListener("change", renderizar);
filtroCor.addEventListener("change", renderizar);
botaoLimpar.addEventListener("click", limparFiltros);
renderizar();
