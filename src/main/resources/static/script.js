const API = "http://localhost:8080/api/produtos";

document.addEventListener("DOMContentLoaded", function() {
  carregarProdutos();

  document.getElementById("btn-novo").addEventListener("click", () => {
    mostrarFormParaInserir();
  });

  document.getElementById("btn-cancelar").addEventListener("click", () => {
    esconderFormulario();
  });

  document.getElementById("produto-form").addEventListener("submit", function(e) {
    e.preventDefault();
    salvarProduto();
  });
});

function carregarProdutos() {
  fetch(API)
    .then(resp => resp.json())
    .then(data => {
      montarLista(data);
      esconderFormulario();
    })
    .catch(err => {
      console.error("Erro ao carregar produtos:", err);
      alert("Não foi possível carregar os produtos.");
    });
}

function montarLista(produtos) {
  const container = document.getElementById("cards-container");
  container.innerHTML = "";

  if (!produtos || produtos.length === 0) {
    container.innerHTML = "<p>Nenhum produto cadastrado.</p>";
    return;
  }

  for (let i = 0; i < produtos.length; i++) {
    const p = produtos[i];

    const card = document.createElement("div");
    card.className = "card";

    const titulo = document.createElement("h3");
    titulo.innerText = p.nome;
    card.appendChild(titulo);

    const meta = document.createElement("div");
    meta.className = "meta";
    meta.innerHTML = `Fabricante: ${p.fabricante} <br> Preço: R$ ${Number(p.preco).toFixed(2)} <br> Quantidade: ${p.quantidade}`;
    card.appendChild(meta);


    if (p.quantidade <= 3) {
      const badge = document.createElement("span");
      badge.className = "badge";
      badge.innerText = "Estoque baixo";
      meta.appendChild(badge);
    }

    const desc = document.createElement("div");
    desc.className = "descricao";
    desc.innerText = p.descricao;
    card.appendChild(desc);

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const btnAlterar = document.createElement("button");
    btnAlterar.className = "btn";
    btnAlterar.innerText = "Alterar";
    btnAlterar.addEventListener("click", () => preencherFormulario(p));
    acoes.appendChild(btnAlterar);

    const btnExcluir = document.createElement("button");
    btnExcluir.className = "btn danger";
    btnExcluir.innerText = "Excluir";
    btnExcluir.addEventListener("click", () => {
      if (confirm("Deseja excluir o produto " + p.nome + " ?")) {
        excluirProduto(p.id);
      }
    });
    acoes.appendChild(btnExcluir);

    card.appendChild(acoes);
    container.appendChild(card);
  }
}

function mostrarFormParaInserir() {
  document.getElementById("form-title").innerText = "Incluir novo produto";
  document.getElementById("produto-id").value = "";
  document.getElementById("nome").value = "";
  document.getElementById("fabricante").value = "";
  document.getElementById("preco").value = "";
  document.getElementById("quantidade").value = "";
  document.getElementById("descricao").value = "";
  document.getElementById("form-mensagem").innerText = "";
  document.getElementById("lista-section").classList.add("hidden");
  document.getElementById("form-section").classList.remove("hidden");
}

function esconderFormulario() {
  document.getElementById("form-section").classList.add("hidden");
  document.getElementById("lista-section").classList.remove("hidden");
  document.getElementById("form-mensagem").innerText = "";
}

function preencherFormulario(produto) {
  document.getElementById("form-title").innerText = "Alterar produto - ID " + produto.id;
  document.getElementById("produto-id").value = produto.id;
  document.getElementById("nome").value = produto.nome || "";
  document.getElementById("fabricante").value = produto.fabricante || "";
  document.getElementById("preco").value = produto.preco || "";
  document.getElementById("quantidade").value = produto.quantidade || "";
  document.getElementById("descricao").value = produto.descricao || "";
  document.getElementById("form-mensagem").innerText = "";
  document.getElementById("lista-section").classList.add("hidden");
  document.getElementById("form-section").classList.remove("hidden");
}


function salvarProduto() {
  const id = document.getElementById("produto-id").value;
  const nome = document.getElementById("nome").value.trim();
  const fabricante = document.getElementById("fabricante").value.trim();
  const preco = document.getElementById("preco").value;
  const quantidade = document.getElementById("quantidade").value;
  const descricao = document.getElementById("descricao").value.trim();


  let erros = [];
  if (!nome) erros.push("Nome é obrigatório");
  if (!fabricante) erros.push("Fabricante é obrigatório");
  if (!preco || Number(preco) <= 0) erros.push("Preço deve ser maior que zero");
  if (!quantidade || Number(quantidade) <= 0) erros.push("Quantidade deve ser maior que zero");
  if (!descricao || descricao.length < 10) erros.push("Descrição deve ter ao menos 10 caracteres");

  const mensagemDiv = document.getElementById("form-mensagem");
  if (erros.length > 0) {
    mensagemDiv.className = "mensagem error";
    mensagemDiv.innerText = erros.join("; ");
    return;
  }


  const produto = {
    nome,
    fabricante,
    preco: Number(preco),
    quantidade: Number(quantidade),
    descricao
  };

  if (!id) {

    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(produto)
    })
    .then(async resp => {
      if (!resp.ok) {
        const body = await resp.json().catch(()=>null);
        tratarErrosBackend(body);
        throw new Error("Erro ao salvar");
      }
      return resp.json();
    })
    .then(data => {
      document.getElementById("form-mensagem").className = "mensagem";
      document.getElementById("form-mensagem").innerText = "Produto salvo com sucesso!";
      carregarProdutos();
    })
    .catch(err => {
      console.error(err);
    });

  } else {
    // atualizar
    fetch(API + "/" + id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(produto)
    })
    .then(async resp => {
      if (!resp.ok) {
        const body = await resp.json().catch(()=>null);
        tratarErrosBackend(body);
        throw new Error("Erro ao atualizar");
      }
      return resp.json();
    })
    .then(data => {
      document.getElementById("form-mensagem").className = "mensagem";
      document.getElementById("form-mensagem").innerText = "Produto atualizado com sucesso!";
      carregarProdutos();
    })
    .catch(err => {
      console.error(err);
    });
  }
}


function excluirProduto(id) {
  fetch(API + "/" + id, { method: "DELETE" })
    .then(resp => {
      if (resp.ok) {
        carregarProdutos();
      } else {
        alert("Erro ao excluir produto.");
      }
    })
    .catch(err => {
      console.error("Erro excluir:", err);
      alert("Erro ao excluir produto.");
    });
}

function tratarErrosBackend(body) {
  const msgDiv = document.getElementById("form-mensagem");
  msgDiv.className = "mensagem error";
  if (!body) {
    msgDiv.innerText = "Erro desconhecido no servidor.";
    return;
  }
  if (typeof body === "string") {
    msgDiv.innerText = body;
    return;
  }

  const partes = [];
  for (let k in body) {
    partes.push((k) + ": " + body[k]);
  }
  msgDiv.innerText = partes.join(" | ");
}
