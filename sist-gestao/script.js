/* =========================================================
   TRAVA DE ISOLAMENTO DO CLIENTE (NUNCA CRUZA DADOS!)
   Quando duplicar o Modelo Mestre, mude apenas estas 3 linhas:
   ========================================================= */
const ID_LOJA = "brava_burger";
const NOME_LOJA = "Brava Burguer";
const ICONE_LOJA = "🍔";

const PROJETO_ID = "meu-saas-gestao";
const firebaseConfig = {
  apiKey: "AIzaSyDf9caEnyZVsNNfmUB9rp1Kcevi6td9Sf0",
  authDomain: PROJETO_ID + ".firebaseapp" + ".com",
  projectId: PROJETO_ID,
  storageBucket: PROJETO_ID + ".firebasestorage.app",
  messagingSenderId: "613236610953",
  appId: "1:613236610953:web:8d71f0ac0d7db461fc3358"
};

let auth, db, docLoja, promessaFirebase = null;

function carregarSdkFirebase(arquivo) {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    const base = ["https:/", "www.gstatic" + ".com", "firebasejs", "10.12.2"].join("/");
    s.src = `${base}/${arquivo}`;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

function iniciarFirebase() {
  if (promessaFirebase) return promessaFirebase;
  promessaFirebase = (async () => {
    await carregarSdkFirebase("firebase-app-compat.js");
    await carregarSdkFirebase("firebase-auth-compat.js");
    await carregarSdkFirebase("firebase-firestore-compat.js");

    if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
    auth = firebase.auth();
    db = firebase.firestore();
    db.enablePersistence({ synchronizeTabs: true }).catch(() => {});
    docLoja = db.collection("lojas").doc(ID_LOJA);
    registrarObservadorAuth();
  })();
  return promessaFirebase;
}

const ICONES_CATEGORIA = {
  Lanches: "🍔", Pizzas: "🍕", Porções: "🍟",
  Molhos: "🥣", Bebidas: "🥤", Sobremesas: "🍨", Combos: "🥡"
};

let produtos = [];
let movimentacoes = [];
let carrinho = [];
let categoriaAtiva = "Todos";
let comboPendenteModal = null;
let idEmEdicao = null;

document.getElementById("nome-loja-titulo").textContent = NOME_LOJA;
document.getElementById("logo-sigla").textContent = ICONE_LOJA;
document.getElementById("login-nome-loja").textContent = NOME_LOJA;
document.getElementById("login-icone").textContent = ICONE_LOJA;
/* =========================================================
   LOGIN APENAS COM SENHA, LOGOUT & SINCRONIZAÇÃO EM TEMPO REAL
   ========================================================= */
document.getElementById("form-login").addEventListener("submit", async (e) => {
  e.preventDefault();
  const senha = document.getElementById("login-senha").value;
  const btn = document.getElementById("btn-entrar-loja");
  const msgErro = document.getElementById("login-erro");

  btn.disabled = true;
  btn.textContent = "⏳ Verificando...";
  msgErro.classList.add("hidden");

  try {
    await iniciarFirebase();
    await auth.signInWithEmailAndPassword(`${ID_LOJA}@sistema.local`, senha);
    document.getElementById("login-senha").value = "";
  } catch (err) {
    console.error("Erro Firebase:", err);
    const isSenhaErrada = err.code === "auth/wrong-password" || err.code === "auth/invalid-credential" || err.code === "auth/user-not-found";
    msgErro.textContent = isSenhaErrada
      ? "❌ Senha incorreta. Tente novamente."
      : `⚠️ Erro (${err.code || "verifique a internet"}).`;
    msgErro.classList.remove("hidden");
  } finally {
    btn.disabled = false;
    btn.textContent = "🔓 Acessar Sistema";
  }
});

document.getElementById("btn-sair-loja").addEventListener("click", async () => {
  if (auth && confirm("Deseja trancar e sair do sistema?")) {
    await auth.signOut();
  }
});

function registrarObservadorAuth() {
  auth.onAuthStateChanged((usuario) => {
    if (usuario && usuario.email === `${ID_LOJA}@sistema.local`) {
      document.getElementById("tela-login").classList.add("hidden");
      iniciarSincronizacaoTempoReal();
    } else {
      document.getElementById("tela-login").classList.remove("hidden");
    }
  });
}

function iniciarSincronizacaoTempoReal() {
  docLoja.onSnapshot((snapshot) => {
    if (snapshot.exists) {
      const dados = snapshot.data();
      produtos = Array.isArray(dados.produtos) ? dados.produtos : [];
      movimentacoes = Array.isArray(dados.movimentacoes)
        ? [...dados.movimentacoes].sort((a, b) => (b.id || 0) - (a.id || 0))
        : [];
    }
    renderizarProdutos();
    atualizarFinanceiro();
  }, (err) => {
    console.error("Erro Firestore onSnapshot:", err);
  });
}
function salvarProdutosNuvem() {
  if (!docLoja) return;
  docLoja.set({ produtos }, { merge: true }).catch(() => {
    alert("⚠️ Offline: alteração salva localmente e será enviada assim que a internet voltar.");
  });
}

function registrarMovimentacaoNuvem(novaMov) {
  if (!docLoja) return;
  docLoja.set({
    movimentacoes: firebase.firestore.FieldValue.arrayUnion(novaMov)
  }, { merge: true }).catch(() => {
    alert("⚠️ Offline: registro salvo localmente e será sincronizado assim que a internet voltar.");
  });
}

/* =========================================================
   MENU LATERAL RETRÁTIL, RELÓGIO, SEGURANÇA E ABAS
   ========================================================= */
document.getElementById("btn-toggle-sidebar").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("collapsed");
});

function atualizarRelogio() {
  const agora = new Date();
  const dias = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
  document.getElementById("relogio-data").textContent = agora.toLocaleDateString("pt-BR");
  document.getElementById("relogio-hora").textContent = `${dias[agora.getDay()]}, ${agora.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`;
}
atualizarRelogio();
setInterval(atualizarRelogio, 15000);

function limparTexto(texto) {
  const div = document.createElement("div");
  div.textContent = String(texto || "").trim();
  return div.innerHTML.replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function formatarMoeda(valor) {
  return (Number(valor) || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function arredondar(valor) {
  const num = Number(valor);
  if (!Number.isFinite(num)) return 0;
  return Math.round((num + Number.EPSILON) * 100) / 100;
}

document.querySelectorAll(".nav-btn").forEach((botao) => {
  botao.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach((t) => t.classList.remove("active"));

    botao.classList.add("active");
    document.getElementById(`tab-${botao.getAttribute("data-tab")}`).classList.add("active");
  });
});

/* =========================================================
   MONTADOR INTELIGENTE DE COMBOS (1x a 4x + OPÇÕES PERMITIDAS)
   ========================================================= */
const selectCategoria = document.getElementById("prod-categoria");
const boxConfigCombo = document.getElementById("box-config-combo");
const selPrincipal = document.getElementById("combo-principal");
const selAcomp = document.getElementById("combo-acompanhamento");
const selBebida = document.getElementById("combo-bebida");

selectCategoria.addEventListener("change", () => {
  if (selectCategoria.value === "Combos") {
    boxConfigCombo.classList.remove("hidden");
    preencherOpcoesCombo();
  } else {
    boxConfigCombo.classList.add("hidden");
  }
});

function montarCheckboxes(containerId, listaItens, titulo, marcadosSalvos = null) {
  const box = document.getElementById(containerId);
  if (listaItens.length === 0) {
    box.innerHTML = `<small>Cadastre itens nessa categoria primeiro para limitar as opções.</small>`;
    return;
  }
  box.innerHTML = `<small>${limparTexto(titulo)} (marque os permitidos neste combo):</small>` +
    listaItens.map((item) => {
      const nomeSeguro = limparTexto(item.nome);
      const checked = marcadosSalvos ? marcadosSalvos.includes(item.nome) : true;
      return `
        <label class="check-item">
          <input type="checkbox" value="${nomeSeguro}" ${checked ? "checked" : ""}>
          <span>${nomeSeguro} (${formatarMoeda(item.preco)})</span>
        </label>
      `;
    }).join("");
}

function preencherOpcoesCombo(comboExistente = null) {
  const principais = produtos.filter((p) => ["Lanches", "Pizzas"].includes(p.categoria));
  const acomps = produtos.filter((p) => ["Porções", "Molhos", "Sobremesas"].includes(p.categoria));
  const bebidas = produtos.filter((p) => p.categoria === "Bebidas");

  selPrincipal.innerHTML = `<option value="ESCOLHA_CAIXA" data-preco="0">🔄 Cliente escolhe no caixa</option>` +
    principais.map((p) => `<option value="${limparTexto(p.nome)}" data-preco="${Number(p.preco) || 0}">${limparTexto(p.nome)} (${formatarMoeda(p.preco)})</option>`).join("");

  selAcomp.innerHTML = `<option value="Sem acompanhamento" data-preco="0">Sem acompanhamento</option>` +
    `<option value="ESCOLHA_CAIXA" data-preco="0">🔄 Cliente escolhe no caixa</option>` +
    acomps.map((p) => `<option value="${limparTexto(p.nome)}" data-preco="${Number(p.preco) || 0}">${limparTexto(p.nome)} (${formatarMoeda(p.preco)})</option>`).join("");

  selBebida.innerHTML = `<option value="Sem bebida" data-preco="0">Sem bebida</option>` +
    `<option value="ESCOLHA_CAIXA" data-preco="0">🔄 Cliente escolhe no caixa</option>` +
    bebidas.map((p) => `<option value="${limparTexto(p.nome)}" data-preco="${Number(p.preco) || 0}">${limparTexto(p.nome)} (${formatarMoeda(p.preco)})</option>`).join("");

  if (comboExistente) {
    document.getElementById("combo-qtd-principal").value = comboExistente.principal?.qtd || 1;
    document.getElementById("combo-qtd-acomp").value = comboExistente.acomp?.qtd || 1;
    document.getElementById("combo-qtd-bebida").value = comboExistente.bebida?.qtd || 1;
    selPrincipal.value = comboExistente.principal?.modo || "ESCOLHA_CAIXA";
    selAcomp.value = comboExistente.acomp?.modo || "Sem acompanhamento";
    selBebida.value = comboExistente.bebida?.modo || "Sem bebida";
  }

  montarCheckboxes("check-lista-principal", principais, "Lanches/Pratos liberados", comboExistente?.principal?.opcoes);
  montarCheckboxes("check-lista-acomp", acomps, "Acompanhamentos/Molhos liberados", comboExistente?.acomp?.opcoes);
  montarCheckboxes("check-lista-bebida", bebidas, "Bebidas liberadas", comboExistente?.bebida?.opcoes);

  atualizarSomaCombo();
}
function atualizarSomaCombo() {
  document.getElementById("check-lista-principal").classList.toggle("hidden", selPrincipal.value !== "ESCOLHA_CAIXA");
  document.getElementById("check-lista-acomp").classList.toggle("hidden", selAcomp.value !== "ESCOLHA_CAIXA");
  document.getElementById("check-lista-bebida").classList.toggle("hidden", selBebida.value !== "ESCOLHA_CAIXA");

  const q1 = Number(document.getElementById("combo-qtd-principal").value) || 1;
  const q2 = Number(document.getElementById("combo-qtd-acomp").value) || 1;
  const q3 = Number(document.getElementById("combo-qtd-bebida").value) || 1;

  const p1 = parseFloat(selPrincipal.selectedOptions[0]?.getAttribute("data-preco")) || 0;
  const p2 = parseFloat(selAcomp.selectedOptions[0]?.getAttribute("data-preco")) || 0;
  const p3 = parseFloat(selBebida.selectedOptions[0]?.getAttribute("data-preco")) || 0;

  const totalSeparado = arredondar((q1 * p1) + (q2 * p2) + (q3 * p3));
  document.getElementById("combo-soma-separado").textContent = `Separado: ${formatarMoeda(totalSeparado)}`;
}

[selPrincipal, selAcomp, selBebida,
  document.getElementById("combo-qtd-principal"),
  document.getElementById("combo-qtd-acomp"),
  document.getElementById("combo-qtd-bebida")
].forEach((el) => el.addEventListener("change", atualizarSomaCombo));

/* =========================================================
   CALCULADORA CMV, SALVAR E EDITAR PRODUTO / COMBO
   ========================================================= */
const inputCusto = document.getElementById("cmv-custo");
const inputMargem = document.getElementById("cmv-margem");
const spanSugerido = document.getElementById("cmv-sugerido");
const formProduto = document.getElementById("form-produto");
const btnSubmitProd = document.getElementById("btn-submit-produto");
const btnCancelarEdicao = document.getElementById("btn-cancelar-edicao");
const tituloFormProd = document.getElementById("titulo-form-produto");
let precoSugeridoAtual = 0;

function calcularSugestaoCMV() {
  const custo = parseFloat(inputCusto.value) || 0;
  const margem = parseFloat(inputMargem.value) || 0;
  precoSugeridoAtual = arredondar(custo + (custo * (margem / 100)));
  spanSugerido.textContent = formatarMoeda(precoSugeridoAtual);
}

inputCusto.addEventListener("input", calcularSugestaoCMV);
inputMargem.addEventListener("input", calcularSugestaoCMV);

document.getElementById("btn-usar-sugerido").addEventListener("click", () => {
  if (precoSugeridoAtual > 0) document.getElementById("prod-preco").value = precoSugeridoAtual.toFixed(2);
});

function obterMarcados(containerId) {
  return Array.from(document.querySelectorAll(`#${containerId} input[type="checkbox"]:checked`)).map((cb) => cb.value);
}

function resetarFormularioProduto() {
  idEmEdicao = null;
  formProduto.reset();
  boxConfigCombo.classList.add("hidden");
  spanSugerido.textContent = "R$ 0,00";
  tituloFormProd.textContent = "➕ Cadastrar Novo Produto";
  btnSubmitProd.textContent = "💾 Salvar Produto no PDV";
  btnCancelarEdicao.classList.add("hidden");
}

btnCancelarEdicao.addEventListener("click", resetarFormularioProduto);
function iniciarEdicaoProduto(id) {
  const prod = produtos.find((p) => p.id === id);
  if (!prod) return;

  idEmEdicao = id;
  document.getElementById("prod-nome").value = prod.nome;
  selectCategoria.value = prod.categoria;
  document.getElementById("prod-preco").value = Number(prod.preco || 0).toFixed(2);

  if (prod.categoria === "Combos") {
    boxConfigCombo.classList.remove("hidden");
    preencherOpcoesCombo(prod.comboInfo);
  } else {
    boxConfigCombo.classList.add("hidden");
  }

  tituloFormProd.textContent = "✏️ Editando Produto";
  btnSubmitProd.textContent = "💾 Atualizar Produto";
  btnCancelarEdicao.classList.remove("hidden");
  formProduto.scrollIntoView({ behavior: "smooth" });
}

formProduto.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = document.getElementById("prod-nome").value.trim();
  const categoria = selectCategoria.value.trim() || "Lanches";
  const preco = arredondar(parseFloat(document.getElementById("prod-preco").value));
  if (!nome || preco <= 0) return;

  let comboInfo = null;
  if (categoria === "Combos") {
    const q1 = Number(document.getElementById("combo-qtd-principal").value) || 1;
    const q2 = Number(document.getElementById("combo-qtd-acomp").value) || 1;
    const q3 = Number(document.getElementById("combo-qtd-bebida").value) || 1;
    const v1 = selPrincipal.value, v2 = selAcomp.value, v3 = selBebida.value;

    const opcoes1 = v1 === "ESCOLHA_CAIXA" ? obterMarcados("check-lista-principal") : [];
    const opcoes2 = v2 === "ESCOLHA_CAIXA" ? obterMarcados("check-lista-acomp") : [];
    const opcoes3 = v3 === "ESCOLHA_CAIXA" ? obterMarcados("check-lista-bebida") : [];

    const partes = [];
    partes.push(v1 === "ESCOLHA_CAIXA" ? `${q1}x Lanche (à escolha)` : `${q1}x ${v1}`);
    if (v2 !== "Sem acompanhamento") partes.push(v2 === "ESCOLHA_CAIXA" ? `${q2}x Acomp. (à escolha)` : `${q2}x ${v2}`);
    if (v3 !== "Sem bebida") partes.push(v3 === "ESCOLHA_CAIXA" ? `${q3}x Bebida (à escolha)` : `${q3}x ${v3}`);

    comboInfo = {
      resumo: partes.join(" + "),
      principal: { qtd: q1, modo: v1, opcoes: opcoes1 },
      acomp: { qtd: q2, modo: v2, opcoes: opcoes2 },
      bebida: { qtd: q3, modo: v3, opcoes: opcoes3 }
    };
  }

  if (idEmEdicao) {
    const idx = produtos.findIndex((p) => p.id === idEmEdicao);
    if (idx !== -1) produtos[idx] = { id: idEmEdicao, nome, categoria, preco, comboInfo };
  } else {
    produtos.push({ id: Date.now(), nome, categoria, preco, comboInfo });
  }

  salvarProdutosNuvem();
  resetarFormularioProduto();
  renderizarProdutos();
});
/* =========================================================
   FILTROS DE CATEGORIA, CARTÕES DO PDV E MODAL DE COMBO
   ========================================================= */
function renderizarFiltrosCategoria() {
  const barra = document.getElementById("filtros-categoria");
  const categoriasUnicas = ["Todos", ...new Set(produtos.map((p) => p.categoria))];

  barra.innerHTML = categoriasUnicas.map((cat) => {
    const icone = cat === "Todos" ? "🎛️" : (ICONES_CATEGORIA[cat] || "🍽️");
    const ativo = cat === categoriaAtiva ? "active" : "";
    const catSegura = limparTexto(cat);
    return `<button type="button" class="cat-pill ${ativo}" data-cat="${catSegura}">${icone} ${catSegura}</button>`;
  }).join("");
}

document.getElementById("filtros-categoria").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-cat]");
  if (!btn) return;
  categoriaAtiva = btn.getAttribute("data-cat");
  renderizarProdutos();
});

function renderizarProdutos() {
  renderizarFiltrosCategoria();

  const listaCadastro = document.getElementById("lista-produtos-cadastrados");
  const gridPdv = document.getElementById("lista-produtos-pdv");
  const termoBusca = document.getElementById("busca-pdv").value.toLowerCase().trim();

  listaCadastro.innerHTML = produtos.length === 0
    ? `<p class="empty-msg">Nenhum produto cadastrado ainda.</p>`
    : produtos.map((p) => {
      const icone = ICONES_CATEGORIA[p.categoria] || "🍽️";
      const detalhe = p.comboInfo?.resumo ? `<br><small class="muted">${limparTexto(p.comboInfo.resumo)}</small>` : "";
      return `
        <div class="list-row">
          <div><strong>${icone} ${limparTexto(p.nome)}</strong> <span class="muted">(${limparTexto(p.categoria)})</span>${detalhe}<br><strong class="text-primary">${formatarMoeda(p.preco)}</strong></div>
          <div class="action-btns">
            <button type="button" class="btn-icon-edit" data-edit-prod="${Number(p.id)}" title="Editar">✏️</button>
            <button type="button" class="btn-icon-danger" data-del-prod="${Number(p.id)}" title="Excluir">🗑️</button>
          </div>
        </div>
      `;
    }).join("");

  const filtrados = produtos.filter((p) => (categoriaAtiva === "Todos" || p.categoria === categoriaAtiva) && String(p.nome || "").toLowerCase().includes(termoBusca));

  gridPdv.innerHTML = filtrados.length === 0
    ? `<p class="empty-msg">Nenhum produto nesta categoria.</p>`
    : filtrados.map((p) => {
      const icone = ICONES_CATEGORIA[p.categoria] || "🍽️";
      const sub = p.comboInfo?.resumo ? `<span class="product-card-sub">${limparTexto(p.comboInfo.resumo)}</span>` : "";
      return `
        <button type="button" class="product-card-btn" data-add-pdv="${Number(p.id)}">
          <div class="product-icon-top">${icone}</div>
          <div class="product-card-info">
            <span class="product-card-name">${limparTexto(p.nome)}</span>
            ${sub}
            <span class="product-card-price">${formatarMoeda(p.preco)}</span>
          </div>
        </button>
      `;
    }).join("");
}
document.getElementById("lista-produtos-cadastrados").addEventListener("click", (e) => {
  const btnEdit = e.target.closest("[data-edit-prod]");
  const btnDel = e.target.closest("[data-del-prod]");
  if (btnEdit) {
    iniciarEdicaoProduto(Number(btnEdit.getAttribute("data-edit-prod")));
  } else if (btnDel) {
    const id = Number(btnDel.getAttribute("data-del-prod"));
    if (idEmEdicao === id) resetarFormularioProduto();
    produtos = produtos.filter((p) => p.id !== id);
    salvarProdutosNuvem();
    renderizarProdutos();
  }
});

document.getElementById("busca-pdv").addEventListener("input", renderizarProdutos);

const modalCombo = document.getElementById("modal-combo-pdv");
const containerCamposModal = document.getElementById("modal-campos-dinamicos");

function criarSelectsModal(bloco, rotulo, fallback) {
  if (!bloco || bloco.modo !== "ESCOLHA_CAIXA") return "";
  const lista = bloco.opcoes.length > 0 ? bloco.opcoes : [fallback];
  const optionsHtml = lista.map((nome) => {
    const nomeSeguro = limparTexto(nome);
    return `<option value="${nomeSeguro}">${nomeSeguro}</option>`;
  }).join("");

  let html = "";
  for (let i = 1; i <= bloco.qtd; i++) {
    const num = bloco.qtd > 1 ? ` ${i}` : "";
    html += `<label class="field-label">${limparTexto(rotulo)}${num}:</label><select class="input-dark modal-combo-choice">${optionsHtml}</select>`;
  }
  return html;
}

function abrirModalCombo(prod) {
  comboPendenteModal = prod;
  document.getElementById("modal-combo-titulo").textContent = prod.nome;
  document.getElementById("modal-combo-desc").textContent = prod.comboInfo.resumo;

  containerCamposModal.innerHTML =
    criarSelectsModal(prod.comboInfo.principal, "Lanche / Prato", "Item Padrão") +
    criarSelectsModal(prod.comboInfo.acomp, "Acompanhamento / Molho", "Acompanhamento Padrão") +
    criarSelectsModal(prod.comboInfo.bebida, "Bebida", "Bebida Padrão");

  modalCombo.classList.remove("hidden");
}

document.getElementById("btn-cancelar-combo").addEventListener("click", () => {
  modalCombo.classList.add("hidden");
  comboPendenteModal = null;
});

document.getElementById("btn-confirmar-combo").addEventListener("click", () => {
  if (!comboPendenteModal) return;
  const escolhidos = Array.from(document.querySelectorAll(".modal-combo-choice")).map((s) => s.value);
  adicionarItemCarrinho(comboPendenteModal, escolhidos.join(" + "));
  modalCombo.classList.add("hidden");
  comboPendenteModal = null;
});
function adicionarItemCarrinho(prod, detalheExtra = "") {
  const chaveUnica = `${prod.id}_${detalheExtra}`;
  const existente = carrinho.find((item) => item.chave === chaveUnica);
  if (existente) {
    existente.qtd += 1;
  } else {
    carrinho.push({
      chave: chaveUnica,
      nome: prod.nome,
      detalhe: detalheExtra || (prod.comboInfo?.resumo || ""),
      preco: Number(prod.preco) || 0,
      qtd: 1
    });
  }
  renderizarCarrinho();
}

document.getElementById("lista-produtos-pdv").addEventListener("click", (e) => {
  const card = e.target.closest("[data-add-pdv]");
  if (!card) return;
  const prod = produtos.find((p) => p.id === Number(card.getAttribute("data-add-pdv")));
  if (!prod) return;

  const temEscolha = prod.comboInfo && (
    prod.comboInfo.principal?.modo === "ESCOLHA_CAIXA" ||
    prod.comboInfo.acomp?.modo === "ESCOLHA_CAIXA" ||
    prod.comboInfo.bebida?.modo === "ESCOLHA_CAIXA"
  );

  temEscolha ? abrirModalCombo(prod) : adicionarItemCarrinho(prod);
});

const selectPagamento = document.getElementById("forma-pagamento");
const boxTroco = document.getElementById("box-troco");
const inputRecebido = document.getElementById("valor-recebido");
const inputDesconto = document.getElementById("input-desconto");
const inputTaxa = document.getElementById("input-taxa");
const inputObs = document.getElementById("input-obs-pedido");

document.getElementById("btn-toggle-ajuste").addEventListener("click", () => {
  document.getElementById("box-ajuste-valor").classList.toggle("hidden");
});

selectPagamento.addEventListener("change", () => {
  boxTroco.classList.toggle("hidden", selectPagamento.value !== "Dinheiro");
  if (selectPagamento.value !== "Dinheiro") inputRecebido.value = "";
  atualizarTotaisCarrinho();
});

[inputRecebido, inputDesconto, inputTaxa].forEach((el) => el.addEventListener("input", atualizarTotaisCarrinho));

function calcularValoresCarrinho() {
  const subtotal = arredondar(carrinho.reduce((s, item) => s + item.preco * item.qtd, 0));
  const desconto = Math.max(0, parseFloat(inputDesconto.value) || 0);
  const taxa = Math.max(0, parseFloat(inputTaxa.value) || 0);
  const ajusteLiquido = arredondar(taxa - desconto);
  const total = Math.max(0, arredondar(subtotal + ajusteLiquido));
  return { subtotal, ajusteLiquido, total };
}

function atualizarTotaisCarrinho() {
  const { subtotal, ajusteLiquido, total } = calcularValoresCarrinho();
  document.getElementById("subtotal-pedido").textContent = formatarMoeda(subtotal);
  document.getElementById("ajuste-resumo").textContent = formatarMoeda(ajusteLiquido);
  document.getElementById("total-pedido").textContent = formatarMoeda(total);
  const recebido = parseFloat(inputRecebido.value) || 0;
  document.getElementById("valor-troco").textContent = formatarMoeda(recebido > total ? arredondar(recebido - total) : 0);
}
function renderizarCarrinho() {
  const divItens = document.getElementById("itens-pedido");
  divItens.innerHTML = carrinho.length === 0
    ? `<p class="empty-msg">Toque nos produtos ao lado para adicionar.</p>`
    : carrinho.map((item, i) => `
      <div class="cart-item-row">
        <div class="cart-item-title">
          <strong>${limparTexto(item.nome)}</strong>
          ${item.detalhe ? `<span class="cart-item-desc">${limparTexto(item.detalhe)}</span>` : ""}
          <small class="muted">${formatarMoeda(item.preco * item.qtd)}</small>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-qty-minus="${i}">-</button>
          <strong>${item.qtd}</strong>
          <button type="button" class="qty-btn" data-qty-plus="${i}">+</button>
        </div>
      </div>
    `).join("");
  atualizarTotaisCarrinho();
}

document.getElementById("itens-pedido").addEventListener("click", (e) => {
  const minus = e.target.getAttribute("data-qty-minus");
  const plus = e.target.getAttribute("data-qty-plus");
  if (minus !== null) {
    const idx = Number(minus);
    carrinho[idx].qtd > 1 ? (carrinho[idx].qtd -= 1) : carrinho.splice(idx, 1);
    renderizarCarrinho();
  } else if (plus !== null) {
    carrinho[Number(plus)].qtd += 1;
    renderizarCarrinho();
  }
});

document.getElementById("btn-limpar-pedido").addEventListener("click", () => {
  carrinho = [];
  inputRecebido.value = "";
  inputDesconto.value = "0";
  inputTaxa.value = "0";
  inputObs.value = "";
  renderizarCarrinho();
});

document.getElementById("btn-finalizar-venda").addEventListener("click", () => {
  if (carrinho.length === 0) return alert("Adicione pelo menos um produto ao carrinho.");
  const { total } = calcularValoresCarrinho();
  const forma = selectPagamento.value;
  const obs = inputObs.value.trim();
  const resumo = carrinho.map((i) => `${i.qtd}x ${i.nome}${i.detalhe ? ` (${i.detalhe})` : ""}`).join(", ");
  const descFinal = obs ? `Venda (${forma}): ${resumo} | Obs: ${obs}` : `Venda (${forma}): ${resumo}`;
  const hora = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

  const novaVenda = { id: Date.now(), tipo: "entrada", descricao: descFinal, forma, valor: total, hora };
  movimentacoes.unshift(novaVenda);
  registrarMovimentacaoNuvem(novaVenda);

  carrinho = [];
  inputRecebido.value = "";
  inputDesconto.value = "0";
  inputTaxa.value = "0";
  inputObs.value = "";
  renderizarCarrinho();
  atualizarFinanceiro();
  alert(`✅ Venda de ${formatarMoeda(total)} finalizada!`);
});
document.getElementById("form-saida").addEventListener("submit", (e) => {
  e.preventDefault();
  const desc = document.getElementById("saida-desc").value.trim();
  const valor = arredondar(parseFloat(document.getElementById("saida-valor").value));
  if (!desc || valor <= 0) return;
  const hora = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

  const novaSaida = { id: Date.now(), tipo: "saida", descricao: desc, forma: "Saída", valor, hora };
  movimentacoes.unshift(novaSaida);
  registrarMovimentacaoNuvem(novaSaida);

  e.target.reset();
  atualizarFinanceiro();
});

function atualizarFinanceiro() {
  let entradas = 0, saidas = 0, pix = 0, cartao = 0, dinheiro = 0;
  movimentacoes.forEach((m) => {
    const val = Math.max(0, arredondar(m.valor));
    if (m.tipo === "entrada") {
      entradas = arredondar(entradas + val);
      if (m.forma === "Pix") pix = arredondar(pix + val);
      if (m.forma === "Cartão") cartao = arredondar(cartao + val);
      if (m.forma === "Dinheiro") dinheiro = arredondar(dinheiro + val);
    } else {
      saidas = arredondar(saidas + val);
    }
  });

  document.getElementById("kpi-faturamento").textContent = formatarMoeda(entradas);
  document.getElementById("kpi-saidas").textContent = formatarMoeda(saidas);
  document.getElementById("kpi-lucro").textContent = formatarMoeda(arredondar(entradas - saidas));
  document.getElementById("total-pix").textContent = formatarMoeda(pix);
  document.getElementById("total-cartao").textContent = formatarMoeda(cartao);
  document.getElementById("total-dinheiro").textContent = formatarMoeda(dinheiro);

  const listaMov = document.getElementById("lista-movimentacoes");
  listaMov.innerHTML = movimentacoes.length === 0
    ? `<p class="empty-msg">Nenhuma movimentação registrada neste turno.</p>`
    : movimentacoes.map((m) => `
      <div class="list-row">
        <div><strong>${limparTexto(m.descricao)}</strong><br><small class="muted">⏰ ${limparTexto(m.hora)}</small></div>
        <strong class="${m.tipo === "entrada" ? "text-success" : "text-danger"}">${m.tipo === "entrada" ? "+" : "-"} ${formatarMoeda(m.valor)}</strong>
      </div>
    `).join("");
}

document.getElementById("btn-exportar-backup").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify({ loja: ID_LOJA, dataExportacao: new Date().toISOString(), produtos, movimentacoes }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `backup_${ID_LOJA}_${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
});

document.getElementById("input-importar-backup").addEventListener("change", (e) => {
  const arquivo = e.target.files[0];
  if (!arquivo) return;
  const leitor = new FileReader();
  leitor.onload = (ev) => {
    try {
      const dados = JSON.parse(ev.target.result);
      if (!Array.isArray(dados.produtos) || !Array.isArray(dados.movimentacoes)) throw new Error();
      if (dados.loja && dados.loja !== ID_LOJA && !confirm(`Este backup pertence à loja "${dados.loja}". Deseja importar mesmo assim?`)) return;

      produtos = dados.produtos.filter((p) => p && typeof p.nome === "string").map((p) => ({
        id: Number(p.id) || Date.now(),
        nome: String(p.nome).slice(0, 60),
        categoria: String(p.categoria || "Lanches").slice(0, 30),
        preco: Math.max(0, arredondar(p.preco)),
        comboInfo: p.comboInfo || null
      }));

      movimentacoes = dados.movimentacoes.filter((m) => m && typeof m.descricao === "string").map((m) => ({
        id: Number(m.id) || Date.now(),
        tipo: m.tipo === "saida" ? "saida" : "entrada",
        descricao: String(m.descricao).slice(0, 250),
        forma: String(m.forma || "Pix").slice(0, 20),
        valor: Math.max(0, arredondar(m.valor)),
        hora: String(m.hora || "--:--").slice(0, 10)
      }));

      if (docLoja) docLoja.set({ produtos, movimentacoes }, { merge: true });
      renderizarProdutos();
      atualizarFinanceiro();
      alert("✅ Backup validado e restaurado com sucesso!");
    } catch {
      alert("❌ Arquivo de backup inválido ou corrompido.");
    } finally {
      e.target.value = "";
    }
  };
  leitor.readAsText(arquivo);
});

document.getElementById("btn-zerar-dia").addEventListener("click", () => {
  if (confirm("Encerrar turno e zerar vendas/saídas de hoje?")) {
    movimentacoes = [];
    if (docLoja) docLoja.set({ movimentacoes: [] }, { merge: true });
    atualizarFinanceiro();
  }
});

iniciarFirebase().catch((err) => console.error("Falha ao iniciar Firebase:", err));
renderizarProdutos();
renderizarCarrinho();
atualizarFinanceiro();
