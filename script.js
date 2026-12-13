// ==========================================
// CONFIGURAÇÃO DA LOJA (ALTERE AQUI PARA CADA CLIENTE)
// ==========================================
const NOME_LOJA = "BRAVA BURGER";
const TELEFONE_WHATSAPP = "5511993366811";
const TAXA_ENTREGA = 6.00;

// ADICIONAIS PADRÃO PARA HAMBÚRGUERES
const ADICIONAIS_BURGER = [
    { nome: "+1 Hambúrguer 180g na brasa", preco: 9.00 },
    { nome: "+ Bacon Crocante Defumado", preco: 5.00 },
    { nome: "+ Queijo Cheddar Cremoso", preco: 4.50 },
    { nome: "+ Cebola Caramelizada", preco: 3.50 }
];

// ==========================================
// CATÁLOGO DE PRODUTOS
// ==========================================
const produtos = [
    {
        id: 1,
        categoria: "hamburgueres",
        nome: "Brava Clássico",
        descricao: "Pão brioche selado na manteiga, hambúrguer 180g na brasa, queijo cheddar inglês e maionese artesanal.",
        preco: 28.90,
        imagem: "img/burger-classico.jpg",
        adicionais: ADICIONAIS_BURGER
    },
    {
        id: 2,
        categoria: "hamburgueres",
        nome: "Brava Bacon Duplo",
        descricao: "Dois hambúrgueres 150g, dobro de cheddar cremoso, fatias crocantes de bacon defumado e molho barbecue.",
        preco: 36.90,
        imagem: "img/burger-bacon.jpg",
        adicionais: ADICIONAIS_BURGER
    },
    {
        id: 3,
        categoria: "hamburgueres",
        nome: "Brava Gorgonzola",
        descricao: "Hambúrguer 180g, creme de queijo gorgonzola, cebola caramelizada no açúcar mascavo e rúcula fresca.",
        preco: 34.50,
        imagem: "img/burger-gorgonzola.jpg",
        adicionais: ADICIONAIS_BURGER
    },
    {
        id: 4,
        categoria: "acompanhamentos",
        nome: "Batata Rústica com Alecrim",
        descricao: "Porção generosa de batatas artesanais crocantes temperadas com sal grosso, páprica e alecrim.",
        preco: 18.00,
        imagem: "img/batata-rustica.jpg"
    },
    {
        id: 5,
        categoria: "acompanhamentos",
        nome: "Onion Rings Crocantes",
        descricao: "Anéis de cebola empanados super crocantes acompanhados de molho ranch da casa.",
        preco: 21.00,
        imagem: "img/onion-rings.jpg"
    },
    {
        id: 6,
        categoria: "bebidas",
        nome: "Refrigerante Lata 350ml",
        descricao: "Refrigerante bem gelado em lata 350ml. Selecione o sabor desejado abaixo.",
        preco: 6.50,
        imagem: "img/coca-lata.jpg",
        tituloOpcao: "Qual refrigerante você deseja?",
        placeholderOpcao: "Selecione o sabor do refrigerante...",
        opcoes: ["Coca-Cola", "Coca-Cola Zero", "Guaraná Antarctica", "Fanta Laranja", "Sprite"]
    },
    {
        id: 7,
        categoria: "bebidas",
        nome: "Suco Natural 500ml",
        descricao: "Suco feito na hora com frutas selecionadas. Selecione o sabor desejado abaixo.",
        preco: 11.00,
        imagem: "img/suco-laranja.jpg",
        tituloOpcao: "Qual sabor de suco você deseja?",
        placeholderOpcao: "Selecione o sabor do suco...",
        opcoes: ["Laranja", "Maracujá", "Limão", "Abacaxi com Hortelã"]
    }
];

let carrinho = [];

// Formatar número para Real (R$)
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Exibir os produtos na tela automaticamente
function renderizarCardapio() {
    produtos.forEach(produto => {
        const container = document.getElementById("lista-" + produto.categoria);
        if (!container) return;

        const temOpcoes = produto.opcoes && produto.opcoes.length > 0;
        const temAdicionais = produto.adicionais && produto.adicionais.length > 0;
        const precisaAbrirModal = temOpcoes || temAdicionais;

        const textoBotao = temOpcoes ? "Escolher" : (temAdicionais ? "+ Montar" : "+ Adicionar");
        const acaoBotao = precisaAbrirModal ? `abrirDetalhesProduto(${produto.id})` : `adicionarAoCarrinho(${produto.id})`;
        const textoBadge = temOpcoes ? "🔍 Ver sabores" : (temAdicionais ? "🍔 + Adicionais" : "🔍 Ver detalhes");

        const card = document.createElement("div");
        card.className = "card-produto" + (produto.categoria === "bebidas" ? " card-bebida" : "");
        card.innerHTML = `
            <div class="card-img-wrapper" onclick="abrirDetalhesProduto(${produto.id})">
                <img src="${produto.imagem}" alt="${produto.nome}" loading="lazy">
                <span class="badge-ver-mais">${textoBadge}</span>
            </div>
            <div class="card-info">
                <h3 onclick="abrirDetalhesProduto(${produto.id})">${produto.nome}</h3>
                <p>${produto.descricao}</p>
                <div class="card-rodape">
                    <span class="preco">${formatarMoeda(produto.preco)}</span>
                    <button class="btn-adicionar" onclick="${acaoBotao}">${textoBotao}</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Abrir modal com detalhes, sabores e adicionais pagos
function abrirDetalhesProduto(id) {
    const produto = produtos.find(p => p.id === id);
    if (!produto) return;

    const imgEl = document.getElementById("detalhe-img");
    imgEl.src = produto.imagem;
    imgEl.alt = produto.nome;

    document.getElementById("detalhe-nome").textContent = produto.nome;
    document.getElementById("detalhe-descricao").textContent = produto.descricao;

    const precoEl = document.getElementById("detalhe-preco");
    precoEl.textContent = formatarMoeda(produto.preco);

    // 1. Configurar Opção Única (Sabores com frase cinza inicial)
    const containerOpcoes = document.getElementById("detalhe-opcoes-container");
    const labelOpcao = document.getElementById("detalhe-label-opcao");
    const selectOpcao = document.getElementById("detalhe-select-opcao");

    if (produto.opcoes && produto.opcoes.length > 0) {
        labelOpcao.textContent = produto.tituloOpcao || "Escolha uma opção:";
        selectOpcao.innerHTML = "";
        selectOpcao.className = "select-vazio";

        const optPadrao = document.createElement("option");
        optPadrao.value = "";
        optPadrao.textContent = produto.placeholderOpcao || "Selecione o sabor...";
        optPadrao.disabled = true;
        optPadrao.selected = true;
        selectOpcao.appendChild(optPadrao);

        produto.opcoes.forEach(opcao => {
            const opt = document.createElement("option");
            opt.value = opcao;
            opt.textContent = opcao;
            selectOpcao.appendChild(opt);
        });

        selectOpcao.onchange = () => {
            selectOpcao.className = selectOpcao.value === "" ? "select-vazio" : "";
        };

        containerOpcoes.style.display = "block";
    } else {
        containerOpcoes.style.display = "none";
        selectOpcao.innerHTML = "";
    }

    // 2. Configurar Adicionais Pagos (Checkboxes)
    const containerAdicionais = document.getElementById("detalhe-adicionais-container");
    const listaAdicionais = document.getElementById("lista-adicionais-checkbox");

    if (produto.adicionais && produto.adicionais.length > 0) {
        listaAdicionais.innerHTML = "";
        produto.adicionais.forEach((adicional, index) => {
            const label = document.createElement("label");
            label.className = "item-adicional";
            label.innerHTML = `
                <div class="item-adicional-esquerda">
                    <input type="checkbox" value="${index}" data-preco="${adicional.preco}" data-nome="${adicional.nome}">
                    <span>${adicional.nome}</span>
                </div>
                <span class="item-adicional-preco">+ ${formatarMoeda(adicional.preco)}</span>
            `;
            listaAdicionais.appendChild(label);
        });

        const checkboxes = listaAdicionais.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach(cb => {
            cb.addEventListener("change", () => {
                let somaExtras = 0;
                checkboxes.forEach(item => {
                    if (item.checked) somaExtras += parseFloat(item.dataset.preco);
                });
                precoEl.textContent = formatarMoeda(produto.preco + somaExtras);
            });
        });

        containerAdicionais.style.display = "block";
    } else {
        containerAdicionais.style.display = "none";
        listaAdicionais.innerHTML = "";
    }

    // Botão Confirmar no Modal
    const btnAdicionarModal = document.getElementById("btn-detalhe-adicionar");
    btnAdicionarModal.onclick = () => {
        if (produto.opcoes && produto.opcoes.length > 0 && !selectOpcao.value) {
            alert("Por favor, selecione o sabor antes de adicionar ao pedido.");
            selectOpcao.focus();
            return;
        }

        const opcaoEscolhida = (produto.opcoes && produto.opcoes.length > 0) ? selectOpcao.value : "";
        const extrasEscolhidos = [];

        if (produto.adicionais && produto.adicionais.length > 0) {
            const marcados = listaAdicionais.querySelectorAll('input[type="checkbox"]:checked');
            marcados.forEach(cb => {
                extrasEscolhidos.push({
                    nome: cb.dataset.nome,
                    preco: parseFloat(cb.dataset.preco)
                });
            });
        }

        adicionarAoCarrinho(produto.id, opcaoEscolhida, extrasEscolhidos);
        document.getElementById("modal-produto").classList.remove("ativo");
    };

    document.getElementById("modal-produto").classList.add("ativo");
}
// Fechar modal de detalhes ao clicar no X ou fora da caixa
const modalProduto = document.getElementById("modal-produto");
const btnFecharProduto = document.getElementById("btn-fechar-produto");
if (btnFecharProduto && modalProduto) {
    btnFecharProduto.addEventListener("click", () => {
        modalProduto.classList.remove("ativo");
    });
    modalProduto.addEventListener("click", (e) => {
        if (e.target === modalProduto) {
            modalProduto.classList.remove("ativo");
        }
    });
}

// Adicionar item ao carrinho (com sabor e adicionais)
function adicionarAoCarrinho(id, opcao = "", extras = []) {
    const produto = produtos.find(p => p.id === id);
    if (!produto) return;

    const nomesExtras = extras.map(e => e.nome).sort().join(", ");
    const valorExtras = extras.reduce((soma, e) => soma + e.preco, 0);
    const precoUnitarioTotal = produto.preco + valorExtras;

    const chaveItem = `${id}|${opcao}|${nomesExtras}`;
    const nomeExibicao = opcao ? `${produto.nome} (${opcao})` : produto.nome;
    const itemExistente = carrinho.find(item => item.chave === chaveItem);

    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        carrinho.push({
            chave: chaveItem,
            id: produto.id,
            nome: nomeExibicao,
            extrasTexto: nomesExtras,
            preco: precoUnitarioTotal,
            quantidade: 1
        });
    }

    atualizarCarrinho();
}

// Alterar quantidade (+ ou -)
function alterarQuantidade(chave, delta) {
    const item = carrinho.find(i => i.chave === chave);
    if (!item) return;

    item.quantidade += delta;

    if (item.quantidade <= 0) {
        carrinho = carrinho.filter(i => i.chave !== chave);
    }

    atualizarCarrinho();
}

// Atualizar visualização e cálculos do carrinho
function atualizarCarrinho() {
    const listaItensEl = document.getElementById("itens-carrinho");
    const contadorEl = document.getElementById("contador-carrinho");
    const totalFlutuanteEl = document.getElementById("total-flutuante");
    const subtotalEl = document.getElementById("valor-subtotal");
    const entregaEl = document.getElementById("valor-entrega");
    const totalEl = document.getElementById("valor-total");
    const selectEntrega = document.getElementById("tipo-entrega");

    const tipoEntrega = selectEntrega ? selectEntrega.value : "entrega";
    const totalItens = carrinho.reduce((soma, item) => soma + item.quantidade, 0);
    const subtotal = carrinho.reduce((soma, item) => soma + (item.preco * item.quantidade), 0);
    const taxaAtual = (totalItens > 0 && tipoEntrega === "entrega") ? TAXA_ENTREGA : 0;
    const totalGeral = subtotal + taxaAtual;

    if (contadorEl) contadorEl.textContent = totalItens;
    if (totalFlutuanteEl) totalFlutuanteEl.textContent = formatarMoeda(totalGeral);
    if (subtotalEl) subtotalEl.textContent = formatarMoeda(subtotal);
    if (entregaEl) {
        entregaEl.textContent = tipoEntrega === "retirada" ? "Grátis (Retirada)" : formatarMoeda(taxaAtual);
    }
    if (totalEl) totalEl.textContent = formatarMoeda(totalGeral);

    if (!listaItensEl) return;

    if (carrinho.length === 0) {
        listaItensEl.innerHTML = '<p class="carrinho-vazio">Seu carrinho está vazio.</p>';
        return;
    }

    listaItensEl.innerHTML = "";
    carrinho.forEach(item => {
        const div = document.createElement("div");
        div.className = "item-carrinho";
        const linhaExtras = item.extrasTexto ? `<div class="item-carrinho-extras">${item.extrasTexto}</div>` : "";
        div.innerHTML = `
            <div class="item-carrinho-info">
                <h4>${item.nome}</h4>
                ${linhaExtras}
                <span>${formatarMoeda(item.preco * item.quantidade)}</span>
            </div>
            <div class="controles-qtd">
                <button class="btn-qtd" onclick="alterarQuantidade('${item.chave}', -1)">-</button>
                <span>${item.quantidade}</span>
                <button class="btn-qtd" onclick="alterarQuantidade('${item.chave}', 1)">+</button>
            </div>
        `;
        listaItensEl.appendChild(div);
    });
}

// Alternar exibição do campo de Endereço (Entrega vs Retirada)
const campoTipoEntrega = document.getElementById("tipo-entrega");
if (campoTipoEntrega) {
    campoTipoEntrega.addEventListener("change", (e) => {
        const grupoEndereco = document.getElementById("grupo-endereco");
        if (grupoEndereco) {
            grupoEndereco.style.display = e.target.value === "entrega" ? "block" : "none";
        }
        atualizarCarrinho();
    });
}

// Alternar exibição do campo de Troco (Dinheiro)
const campoPagamento = document.getElementById("forma-pagamento");
if (campoPagamento) {
    campoPagamento.addEventListener("change", (e) => {
        const grupoTroco = document.getElementById("grupo-troco");
        if (grupoTroco) {
            grupoTroco.style.display = e.target.value === "Dinheiro" ? "block" : "none";
        }
    });
}

// Abrir e fechar modal do carrinho
const modal = document.getElementById("modal-carrinho");
const btnAbrir = document.getElementById("btn-abrir-carrinho");
const btnFechar = document.getElementById("btn-fechar-carrinho");

if (btnAbrir && modal) {
    btnAbrir.addEventListener("click", () => {
        modal.classList.add("ativo");
        atualizarCarrinho();
    });
}

if (btnFechar && modal) {
    btnFechar.addEventListener("click", () => {
        modal.classList.remove("ativo");
    });
}

// Montar mensagem e abrir WhatsApp diretamente
const btnFinalizar = document.getElementById("btn-finalizar-whatsapp");
if (btnFinalizar) {
    btnFinalizar.addEventListener("click", () => {
        if (carrinho.length === 0) {
            alert("Adicione pelo menos um item ao carrinho antes de finalizar!");
            return;
        }

        const tipoEntrega = document.getElementById("tipo-entrega").value;
        const nome = document.getElementById("nome-cliente").value.trim();
        const endereco = document.getElementById("endereco-cliente").value.trim();
        const pagamento = document.getElementById("forma-pagamento").value;
        const troco = document.getElementById("valor-troco").value.trim();
        const obs = document.getElementById("observacoes-pedido").value.trim();

        if (!nome) {
            alert("Por favor, preencha seu nome.");
            return;
        }

        if (tipoEntrega === "entrega" && !endereco) {
            alert("Por favor, preencha seu endereço de entrega.");
            return;
        }

        let mensagem = "*NOVO PEDIDO - " + NOME_LOJA + "*\n\n";
        mensagem += "*Cliente:* " + nome + "\n";
        mensagem += "*Tipo:* " + (tipoEntrega === "entrega" ? "🛵 Entrega (Delivery)" : "🏪 Retirada no Balcão") + "\n";

        if (tipoEntrega === "entrega") {
            mensagem += "*Endereço:* " + endereco + "\n";
        }

        mensagem += "\n*Itens do Pedido:*\n";

        let subtotal = 0;
        carrinho.forEach(item => {
            const totalItem = item.preco * item.quantidade;
            subtotal += totalItem;
            mensagem += "• " + item.quantidade + "x " + item.nome + " - " + formatarMoeda(totalItem) + "\n";
            if (item.extrasTexto) {
                mensagem += "   _Adicionais: " + item.extrasTexto + "_\n";
            }
        });

        const taxaFinal = tipoEntrega === "entrega" ? TAXA_ENTREGA : 0;
        const totalFinal = subtotal + taxaFinal;

        mensagem += "\n*Subtotal:* " + formatarMoeda(subtotal) + "\n";
        mensagem += "*Taxa de Entrega:* " + (tipoEntrega === "entrega" ? formatarMoeda(taxaFinal) : "Grátis (Retirada)") + "\n";
        mensagem += "*TOTAL A PAGAR:* " + formatarMoeda(totalFinal) + "\n\n";

        mensagem += "*Pagamento:* " + pagamento + "\n";
        if (pagamento === "Dinheiro") {
            mensagem += "*Troco:* " + (troco ? "Para " + troco : "Não precisa de troco") + "\n";
        }

        if (obs) {
            mensagem += "\n*Observações:* " + obs + "\n";
        }

        const baseZap = ["https://", "api.", "whatsapp", ".com/send?phone="].join("");
        const urlWhatsApp = baseZap + TELEFONE_WHATSAPP + "&text=" + encodeURIComponent(mensagem);
        window.location.href = urlWhatsApp;
    });
}

// Inicializar
renderizarCardapio();
atualizarCarrinho();
