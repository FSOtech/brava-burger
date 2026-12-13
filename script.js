// ==========================================
// CONFIGURAÇÃO DA LOJA (ALTERE AQUI PARA CADA CLIENTE)
// ==========================================
const NOME_LOJA = "BRAVA BURGER";
const TELEFONE_WHATSAPP = "5511993366811";
const TAXA_ENTREGA = 6.00;

// Horário de funcionamento (Formato 24h: ex 18.0 = 18:00, 23.5 = 23:30)
const HORA_ABERTURA = 18.0;
const HORA_FECHAMENTO = 23.5;
const TEXTO_HORARIO = "18:00 às 23:30";

// OPÇÕES PADRÃO DE ADICIONAIS E RETIRADAS PARA LANCHES
const ADICIONAIS_BURGER = [
    { nome: "+1 Hambúrguer 180g na brasa", preco: 9.00 },
    { nome: "+ Bacon Crocante Defumado", preco: 5.00 },
    { nome: "+ Queijo Cheddar Cremoso", preco: 4.50 },
    { nome: "+ Maionese Verde da Casa", preco: 3.00 }
];

const RETIRADAS_BURGER = [
    "Sem cebola",
    "Sem picles",
    "Sem tomate",
    "Sem alface"
];

// ==========================================
// CATÁLOGO DE PRODUTOS (5 CATEGORIAS ESSENCIAIS)
// ==========================================
const produtos = [
    // 1. COMBOS E PROMOÇÕES
    {
        id: 101,
        categoria: "combos",
        nome: "Combo Brava Individual",
        descricao: "1 Brava Clássico (180g) + 1 Batata Rústica individual + 1 Refrigerante Lata 350ml à sua escolha.",
        preco: 44.90,
        imagem: "img/combo-individual.jpg",
        tituloOpcao: "Escolha o refrigerante do combo:",
        placeholderOpcao: "Selecione o sabor do refrigerante...",
        opcoes: ["Coca-Cola", "Coca-Cola Zero", "Guaraná Antarctica", "Fanta Laranja", "Sprite"],
        adicionais: ADICIONAIS_BURGER,
        retiradas: RETIRADAS_BURGER
    },
    {
        id: 102,
        categoria: "combos",
        nome: "Combo Casal Brava Bacon",
        descricao: "2 Brava Bacon Duplo + 1 Porção Grande de Onion Rings + 2 Refrigerantes Lata 350ml.",
        preco: 79.90,
        imagem: "img/combo-casal.jpg",
        tituloOpcao: "Escolha os refrigerantes do combo:",
        placeholderOpcao: "Selecione a combinação de bebidas...",
        opcoes: ["2x Coca-Cola", "2x Guaraná Antarctica", "1x Coca-Cola + 1x Guaraná", "2x Coca-Cola Zero"],
        adicionais: ADICIONAIS_BURGER,
        retiradas: RETIRADAS_BURGER
    },

    // 2. HAMBÚRGUERES CLÁSSICOS
    {
        id: 1,
        categoria: "classicos",
        nome: "Brava Clássico (X-Salada)",
        descricao: "Pão brioche selado na manteiga, hambúrguer 180g na brasa, queijo cheddar inglês, alface americana, tomate, picles e maionese artesanal.",
        preco: 28.90,
        imagem: "img/burger-classico.jpg",
        adicionais: ADICIONAIS_BURGER,
        retiradas: RETIRADAS_BURGER
    },
    {
        id: 2,
        categoria: "classicos",
        nome: "Brava Bacon Duplo",
        descricao: "Pão brioche, dois hambúrgueres smash 150g, dobro de cheddar cremoso, fatias crocantes de bacon defumado e molho barbecue.",
        preco: 36.90,
        imagem: "img/burger-bacon.jpg",
        adicionais: ADICIONAIS_BURGER,
        retiradas: RETIRADAS_BURGER
    },

    // 3. ESPECIAIS DA CASA & VEGGIE
    {
        id: 3,
        categoria: "especiais",
        nome: "Brava Gorgonzola Especial",
        descricao: "Pão australiano, hambúrguer 180g na brasa, creme de queijo gorgonzola, cebola caramelizada no açúcar mascavo e rúcula fresca.",
        preco: 34.50,
        imagem: "img/burger-gorgonzola.jpg",
        adicionais: ADICIONAIS_BURGER,
        retiradas: RETIRADAS_BURGER
    },
    {
        id: 8,
        categoria: "especiais",
        nome: "Brava Veggie Futuro",
        descricao: "Pão brioche, hambúrguer 100% vegetal 160g grelhado, queijo muçarela derretido, tomate confit, rúcula e maionese verde.",
        preco: 32.90,
        imagem: "img/burger-veggie.jpg",
        retiradas: RETIRADAS_BURGER
    },

    // 4. ACOMPANHAMENTOS & MOLHOS
    {
        id: 4,
        categoria: "acompanhamentos",
        nome: "Batata Rústica com Alecrim",
        descricao: "Porção generosa de batatas artesanais crocantes temperadas com sal grosso, páprica defumada e alecrim fresco.",
        preco: 18.00,
        imagem: "img/batata-rustica.jpg"
    },
    {
        id: 5,
        categoria: "acompanhamentos",
        nome: "Onion Rings Crocantes",
        descricao: "Anéis de cebola empanados super crocantes acompanhados de potinho de molho ranch da casa.",
        preco: 21.00,
        imagem: "img/onion-rings.jpg"
    },
    {
        id: 9,
        categoria: "acompanhamentos",
        nome: "Potinho Maionese Verde Artesanal (60ml)",
        descricao: "Maionese cremosa temperada com ervas frescas e alho assado. Ideal para acompanhar lanches e batatas.",
        preco: 4.50,
        imagem: "img/maionese-verde.jpg"
    },

    // 5. BEBIDAS & SOBREMESAS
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
        descricao: "Suco feito na hora com frutas selecionadas, sem conservantes. Selecione o sabor desejado.",
        preco: 11.00,
        imagem: "img/suco-laranja.jpg",
        tituloOpcao: "Qual sabor de suco você deseja?",
        placeholderOpcao: "Selecione o sabor do suco...",
        opcoes: ["Laranja", "Maracujá", "Limão", "Abacaxi com Hortelã"]
    },
    {
        id: 10,
        categoria: "bebidas",
        nome: "Brownie de Chocolate Belga",
        descricao: "Fatia generosa de brownie artesanal macio por dentro com casquinha crocante. Embalagem segura para delivery.",
        preco: 12.90,
        imagem: "img/brownie.jpg"
    }
];

let carrinho = [];

// Verificar se a loja está aberta agora pelo relógio do aparelho
function verificarHorarioFuncionamento() {
    const badge = document.getElementById("badge-status-loja");
    const horarioEl = document.getElementById("texto-horario");
    if (horarioEl) horarioEl.textContent = TEXTO_HORARIO;
    if (!badge) return true;

    const agora = new Date();
    const horaAtual = agora.getHours() + (agora.getMinutes() / 60);
    const estaAberta = horaAtual >= HORA_ABERTURA && horaAtual <= HORA_FECHAMENTO;

    if (estaAberta) {
        badge.textContent = "● Aberto agora";
        badge.classList.remove("fechado");
    } else {
        badge.textContent = "● Fechado no momento (Abre às 18:00)";
        badge.classList.add("fechado");
    }
    return estaAberta;
}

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
        const temRetiradas = produto.retiradas && produto.retiradas.length > 0;
        const precisaAbrirModal = temOpcoes || temAdicionais || temRetiradas;

        const textoBotao = temOpcoes ? "Escolher" : (temAdicionais || temRetiradas ? "+ Montar" : "+ Adicionar");
        const acaoBotao = precisaAbrirModal ? `abrirDetalhesProduto(${produto.id})` : `adicionarAoCarrinho(${produto.id})`;
        const textoBadge = temOpcoes ? "🔍 Ver sabores" : (temAdicionais ? "🍔 Personalizar" : "🔍 Ver detalhes");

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
// Abrir modal com detalhes, sabores, adicionais e retiradas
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

    // 2. Configurar Adicionais Pagos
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

    // 3. Configurar Retirada de Ingredientes (Grátis)
    const containerRetiradas = document.getElementById("detalhe-retiradas-container");
    const listaRetiradas = document.getElementById("lista-retiradas-checkbox");

    if (produto.retiradas && produto.retiradas.length > 0) {
        listaRetiradas.innerHTML = "";
        produto.retiradas.forEach((itemRetirar, index) => {
            const label = document.createElement("label");
            label.className = "item-adicional";
            label.innerHTML = `
                <div class="item-adicional-esquerda">
                    <input type="checkbox" value="${index}" data-retirar="${itemRetirar}">
                    <span>${itemRetirar}</span>
                </div>
                <span class="item-retirada-tag">Grátis</span>
            `;
            listaRetiradas.appendChild(label);
        });
        containerRetiradas.style.display = "block";
    } else {
        containerRetiradas.style.display = "none";
        listaRetiradas.innerHTML = "";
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
        const retiradasEscolhidas = [];

        if (produto.adicionais && produto.adicionais.length > 0) {
            const marcados = listaAdicionais.querySelectorAll('input[type="checkbox"]:checked');
            marcados.forEach(cb => {
                extrasEscolhidos.push({
                    nome: cb.dataset.nome,
                    preco: parseFloat(cb.dataset.preco)
                });
            });
        }

        if (produto.retiradas && produto.retiradas.length > 0) {
            const marcadosRetirar = listaRetiradas.querySelectorAll('input[type="checkbox"]:checked');
            marcadosRetirar.forEach(cb => {
                retiradasEscolhidas.push(cb.dataset.retirar);
            });
        }

        adicionarAoCarrinho(produto.id, opcaoEscolhida, extrasEscolhidos, retiradasEscolhidas);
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

// Adicionar item ao carrinho (com sabor, adicionais e retiradas)
function adicionarAoCarrinho(id, opcao = "", extras = [], retiradas = []) {
    const produto = produtos.find(p => p.id === id);
    if (!produto) return;

    const nomesExtras = extras.map(e => e.nome).sort().join(", ");
    const nomesRetiradas = retiradas.sort().join(", ");
    const valorExtras = extras.reduce((soma, e) => soma + e.preco, 0);
    const precoUnitarioTotal = produto.preco + valorExtras;

    let detalhesLista = [];
    if (nomesExtras) detalhesLista.push(nomesExtras);
    if (nomesRetiradas) detalhesLista.push(nomesRetiradas);
    const detalhesTexto = detalhesLista.join(" | ");

    const chaveItem = `${id}|${opcao}|${detalhesTexto}`;
    const nomeExibicao = opcao ? `${produto.nome} (${opcao})` : produto.nome;
    const itemExistente = carrinho.find(item => item.chave === chaveItem);

    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        carrinho.push({
            chave: chaveItem,
            id: produto.id,
            nome: nomeExibicao,
            extrasTexto: detalhesTexto,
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
${formatarMoeda(item.preco * item.quantidade)}


-
${item.quantidade}
+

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
const abertaAgora = verificarHorarioFuncionamento();
if (!abertaAgora) {
const confirmarForaHorario = confirm("A loja está fechada no momento (Horário: " + TEXTO_HORARIO + "). Deseja enviar o pedido mesmo assim como agendamento?");
if (!confirmarForaHorario) return;
}
const tipoEntrega = document.getElementById("tipo-entrega").value;
const nome = document.getElementById("nome-cliente").value.trim();
const telefoneCliente = document.getElementById("telefone-cliente").value.trim();
const endereco = document.getElementById("endereco-cliente").value.trim();
const pagamento = document.getElementById("forma-pagamento").value;
const troco = document.getElementById("valor-troco").value.trim();
const obs = document.getElementById("observacoes-pedido").value.trim();
if (!nome) {
alert("Por favor, preencha seu nome.");
return;
}
if (!telefoneCliente) {
alert("Por favor, preencha seu telefone/WhatsApp.");
return;
}
if (tipoEntrega === "entrega" && !endereco) {
alert("Por favor, preencha seu endereço de entrega.");
return;
}
let mensagem = "NOVO PEDIDO - " + NOME_LOJA + "\n\n";
mensagem += "Cliente: " + nome + "\n";
mensagem += "Telefone: " + telefoneCliente + "\n";
mensagem += "Tipo: " + (tipoEntrega === "entrega" ? "🛵 Entrega (Delivery)" : "🏪 Retirada no Balcão") + "\n";
if (tipoEntrega === "entrega") {
mensagem += "Endereço: " + endereco + "\n";
}
mensagem += "\nItens do Pedido:\n";
let subtotal = 0;
carrinho.forEach(item => {
const totalItem = item.preco * item.quantidade;
subtotal += totalItem;
mensagem += "• " + item.quantidade + "x " + item.nome + " - " + formatarMoeda(totalItem) + "\n";
if (item.extrasTexto) {
mensagem += "   Personalização: " + item.extrasTexto + "\n";
}
});
const taxaFinal = tipoEntrega === "entrega" ? TAXA_ENTREGA : 0;
const totalFinal = subtotal + taxaFinal;
mensagem += "\nSubtotal: " + formatarMoeda(subtotal) + "\n";
mensagem += "Taxa de Entrega: " + (tipoEntrega === "entrega" ? formatarMoeda(taxaFinal) : "Grátis (Retirada)") + "\n";
mensagem += "TOTAL A PAGAR: " + formatarMoeda(totalFinal) + "\n\n";
mensagem += "Pagamento: " + pagamento + "\n";
if (pagamento === "Dinheiro") {
mensagem += "Troco: " + (troco ? "Para " + troco : "Não precisa de troco") + "\n";
}
if (obs) {
mensagem += "\nObservações: " + obs + "\n";
}
const baseZap = ["https://", "api.", "whatsapp", ".com/send?phone="].join("");
const urlWhatsApp = baseZap + TELEFONE_WHATSAPP + "&text=" + encodeURIComponent(mensagem);
window.location.href = urlWhatsApp;
});
}
// Inicializar
verificarHorarioFuncionamento();
renderizarCardapio();
atualizarCarrinho();