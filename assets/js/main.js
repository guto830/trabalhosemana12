document.addEventListener("DOMContentLoaded", () => {
  const receitasFixas = {
    feijoada: {
      nome: "Feijoada",
      imagem: "https://th.bing.com/th/id/OIP.33eQGK8Tkm6Ia8W5XuFv-AHaE8",
    },
    "arroz-carreteiro": {
      nome: "Arroz Carreteiro",
      imagem: "https://th.bing.com/th/id/OIP.ctEopPdtYDXegXzNCOCSFwHaE9",
    },
    coxinha: {
      nome: "Coxinha",
      imagem: "https://th.bing.com/th/id/OIP.oZPoN1xzKbLq0DHjGRihhgHaF7",
    },
    moqueca: {
      nome: "Moqueca de Peixe",
      imagem: "https://th.bing.com/th/id/OIP.zZxTBTLXFrnA-UAW9CxQ5gHaEK?w=309&h=180&c=7&r=0&o=5&pid=1.7",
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
