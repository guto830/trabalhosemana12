document.addEventListener("DOMContentLoaded", () => {
  const receitasFixas = {
    feijoada: {
      nome: "Feijoada",
      imagem: "assets/img/feijoada1.jpeg",
    },
    "arroz-carreteiro": {
      nome: "Arroz Carreteiro",
      imagem: "assets/img/arroz1.jpeg",
    },
    coxinha: {
      nome: "Coxinha",
      imagem: "assets/img/coxinha1.jpeg",
    },
    moqueca: {
      nome: "Moqueca de Peixe",
      imagem: "assets/img/moqueca1.jpeg",
    },
    acaraje: {
      nome: "Acarajé",
      imagem: "assets/img/acaraje1.jpeg",
    },
    "pato-no-tucupi": {
      nome: "Pato no Tucupi",
      imagem: "assets/img/pato1.jpeg",
    },
    tacaca: {
      nome: "Tacacá",
      imagem: "assets/img/tacaca1.jpeg",
    },
    "pao-de-queijo": {
      nome: "Pão de Queijo",
      imagem: "assets/img/pao1.jpeg",
    },
  };

  const local = JSON.parse(localStorage.getItem("receitasExtra")) || {};
  const receitas = { ...receitasFixas, ...local };
  const container = document.querySelector("#lista-receitas");

  for (const chave in receitas) {
    const r = receitas[chave];
    const card = `
      <div class="col-md-4 mb-4">
        <div class="card h-100">
          <img src="${r.imagem}" class="card-img-top" alt="${r.nome}">
          <div class="card-body">
            <h5 class="card-title">${r.nome}</h5>
            <a href="detalhes.html?receita=${chave}" class="btn btn-primary">Ver Receita</a>
          </div>
        </div>
      </div>
    `;
    container.insertAdjacentHTML("beforeend", card);
  }

  document.getElementById("form-receita").addEventListener("submit", (e) => {
    e.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const ingredientes = document.getElementById("ingredientes").value.trim();
    const imagem = document.getElementById("imagem").value.trim();

    if (!titulo) return alert("Título obrigatório.");

    const slug = titulo.toLowerCase().replace(/\s+/g, "-").replace(/[^\w\-]+/g, "");

    local[slug] = {
      nome: titulo,
      imagem: imagem || "https://via.placeholder.com/400x250?text=Sem+Imagem",
      descricao: ingredientes,
    };

    localStorage.setItem("receitasExtra", JSON.stringify(local));
    alert("Receita adicionada! Recarregue a página para ver.");
    document.getElementById("form-receita").reset();
    const modal = bootstrap.Modal.getInstance(document.getElementById("modalReceita"));
    modal.hide();
  });
});
