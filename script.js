// ==========================================
// CONFIGURAÇÃO DA LOJA (ALTERE AQUI PARA CADA CLIENTE)
// ==========================================
const NOME_LOJA = "BRAVA BURGER";
const TELEFONE_WHATSAPP = "5511993366811";
const TAXA_ENTREGA = 6.00;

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
        imagem: "img/burger-classico.jpg"
    },
    {
        id: 2,
        categoria: "hamburgueres",
        nome: "Brava Bacon Duplo",
        descricao: "Dois hambúrgueres 150g, dobro de cheddar cremoso, fatias crocantes de bacon defumado e molho barbecue.",
        preco: 36.90,
        imagem: "img/burger-bacon.jpg"
    },
    {
        id: 3,
        categoria: "hamburgueres",
        nome: "Brava Gorgonzola",
        descricao: "Hambúrguer 180g, creme de queijo gorgonzola, cebola caramelizada no açúcar mascavo e rúcula fresca.",
        preco: 34.50,
        imagem: "img/burger-gorgonzola.jpg"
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
        nome: "Coca-Cola Gelada 350ml",
        descricao: "Refrigerante gelado em lata 350ml.",
        preco: 6.50,
        imagem: "img/coca-lata.jpg"
    },
    {
        id: 7,
        categoria: "bebidas",
        nome: "Suco Natural de Laranja 500ml",
        descricao: "Suco espremido na hora, sem adição de açúcar.",
        preco: 11.00,
        imagem: "img/suco-laranja.jpg"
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

        const card = document.createElement("div");
        card.className = "card-produto";
        card.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}" loading="lazy">
            <div class="card-info">
                <h3>${produto.nome}</h3>
                <p>${produto.descricao}</p>
                <div class="card-rodape">
                    <span class="preco">${formatarMoeda(produto.preco)}</span>
                    <button class="btn-adicionar" onclick="adicionarAoCarrinho(${produto.id})">+ Adicionar</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Adicionar item ao carrinho
function adicionarAoCarrinho(id) {
    const produto = produtos.find(p => p.id === id);
    const itemExistente = carrinho.find(item => item.id === id);

    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        carrinho.push({ ...produto, quantidade: 1 });
    }

    atualizarCarrinho();
}

// Alterar quantidade (+ ou -)
function alterarQuantidade(id, delta) {
    const item = carrinho.find(i => i.id === id);
    if (!item) return;

    item.quantidade += delta;

    if (item.quantidade <= 0) {
        carrinho = carrinho.filter(i => i.id !== id);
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
    const tipoEntrega = document.getElementById("tipo-entrega").value;

    const totalItens = carrinho.reduce((soma, item) => soma + item.quantidade, 0);
    const subtotal = carrinho.reduce((soma, item) => soma + (item.preco * item.quantidade), 0);
    const taxaAtual = (totalItens > 0 && tipoEntrega === "entrega") ? TAXA_ENTREGA : 0;
    const totalGeral = subtotal + taxaAtual;

    contadorEl.textContent = totalItens;
    totalFlutuanteEl.textContent = formatarMoeda(totalGeral);
    subtotalEl.textContent = formatarMoeda(subtotal);
    entregaEl.textContent = tipoEntrega === "retirada" ? "Grátis (Retirada)" : formatarMoeda(taxaAtual);
    totalEl.textContent = formatarMoeda(totalGeral);

    if (carrinho.length === 0) {
        listaItensEl.innerHTML = '<p class="carrinho-vazio">Seu carrinho está vazio.</p>';
        return;
    }

    listaItensEl.innerHTML = "";
    carrinho.forEach(item => {
        const div = document.createElement("div");
        div.className = "item-carrinho";
        div.innerHTML = `
            <div class="item-carrinho-info">
                <h4>${item.nome}</h4>
                <span>${formatarMoeda(item.preco * item.quantidade)}</span>
            </div>
            <div class="controles-qtd">
                <button class="btn-qtd" onclick="alterarQuantidade(${item.id}, -1)">-</button>
                <span>${item.quantidade}</span>
                <button class="btn-qtd" onclick="alterarQuantidade(${item.id}, 1)">+</button>
            </div>
        `;
        listaItensEl.appendChild(div);
    });
}

// Alternar exibição do campo de Endereço (Entrega vs Retirada)
document.getElementById("tipo-entrega").addEventListener("change", (e) => {
    const grupoEndereco = document.getElementById("grupo-endereco");
    grupoEndereco.style.display = e.target.value === "entrega" ? "block" : "none";
    atualizarCarrinho();
});

// Alternar exibição do campo de Troco (Dinheiro)
document.getElementById("forma-pagamento").addEventListener("change", (e) => {
    const grupoTroco = document.getElementById("grupo-troco");
    grupoTroco.style.display = e.target.value === "Dinheiro" ? "block" : "none";
});

// Abrir e fechar modal do carrinho
const modal = document.getElementById("modal-carrinho");
document.getElementById("btn-abrir-carrinho").addEventListener("click", () => {
    modal.classList.add("ativo");
});
document.getElementById("btn-fechar-carrinho").addEventListener("click", () => {
    modal.classList.remove("ativo");
});

// Montar mensagem e abrir WhatsApp diretamente
document.getElementById("btn-finalizar-whatsapp").addEventListener("click", () => {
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

// Inicializar
renderizarCardapio();
