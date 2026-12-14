"use strict";

function congelarProfundo(obj) {
    if (obj && typeof obj === "object" && !Object.isFrozen(obj)) {
        Object.keys(obj).forEach(chave => congelarProfundo(obj[chave]));
        Object.freeze(obj);
    }
    return obj;
}

const NOME_LOJA = "BRAVA BURGER";
const TELEFONE_WHATSAPP = "5511993366811";
const TAXA_ENTREGA = 6.00;

const HORA_ABERTURA = 10.0;
const HORA_FECHAMENTO = 23.5;
const TEXTO_HORARIO = "10:00 às 23:30";

const ADICIONAIS_BURGER = congelarProfundo([
    { nome: "+1 Hambúrguer 180g na brasa", preco: 9.00 },
    { nome: "+ Bacon Crocante Defumado", preco: 5.00 },
    { nome: "+ Queijo Cheddar Cremoso", preco: 4.50 },
    { nome: "+ Maionese Verde da Casa", preco: 3.00 }
]);

const RETIRADAS_BURGER = congelarProfundo([
    "Sem cebola",
    "Sem picles",
    "Sem tomate",
    "Sem alface"
]);

const produtos = congelarProfundo([
    {
        id: 101,
        categoria: "combos",
        nome: "Combo Brava Individual",
        descricao: "1 Brava Clássico (180g) + 1 Batata Rústica individual + 1 Refrigerante Lata 350ml à sua escolha.",
        preco: 44.90,
        imagem: "img/combo-individual.jpg",
        quantidadeBebidas: 1,
        tituloOpcao: "Escolha o refrigerante do combo:",
        placeholderOpcao: "Selecione o sabor do refrigerante...",
        opcoes: ["Coca-Cola", "Coca-Cola Zero", "Guaraná Antarctica", "Fanta Laranja", "Sprite"],
        quantidadeLanches: 1,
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
        quantidadeBebidas: 2,
        nomesBebidas: ["🥤 Bebida 1 do Combo:", "🥤 Bebida 2 do Combo:"],
        placeholderOpcao: "Selecione o sabor do refrigerante...",
        opcoes: ["Coca-Cola", "Coca-Cola Zero", "Guaraná Antarctica", "Fanta Laranja", "Sprite"],
        quantidadeLanches: 2,
        nomesLanches: ["🍔 Lanche 1 (Brava Bacon Duplo)", "🍔 Lanche 2 (Brava Bacon Duplo)"],
        adicionais: ADICIONAIS_BURGER,
        retiradas: RETIRADAS_BURGER
    },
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
]);

let carrinho = [];

function sanitizarTexto(texto, tamanhoMaximo = 140) {
    if (typeof texto !== "string") return "";
    return texto
        .replace(/[\u0000-\u001F\u007F-\u009F]/g, " ")
        .replace(/[<>]/g, "")
        .replace(/\*/g, "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, tamanhoMaximo);
}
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
        badge.textContent = "● Fechado no momento (Abre às 16:00)";
        badge.classList.add("fechado");
    }
    return estaAberta;
}

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function renderizarCardapio() {
    produtos.forEach(produto => {
        const container = document.getElementById("lista-" + produto.categoria);
        if (!container) return;

        const temOpcoes = produto.opcoes && produto.opcoes.length > 0;
        const temAdicionais = produto.adicionais && produto.adicionais.length > 0;
        const temRetiradas = produto.retiradas && produto.retiradas.length > 0;
        const precisaAbrirModal = temOpcoes || temAdicionais || temRetiradas;

        const textoBotao = temOpcoes ? "Escolher" : (temAdicionais || temRetiradas ? "+ Montar" : "+ Adicionar");
        const textoBadge = temOpcoes ? "🔍 Personalizar" : (temAdicionais ? "🍔 Personalizar" : "🔍 Ver detalhes");

        const card = document.createElement("div");
        card.className = "card-produto" + (produto.categoria === "bebidas" ? " card-bebida" : "");

        const imgWrapper = document.createElement("div");
        imgWrapper.className = "card-img-wrapper";
        imgWrapper.addEventListener("click", () => abrirDetalhesProduto(produto.id));

        const img = document.createElement("img");
        img.src = produto.imagem;
        img.alt = produto.nome;
        img.loading = "lazy";

        const badge = document.createElement("span");
        badge.className = "badge-ver-mais";
        badge.textContent = textoBadge;

        imgWrapper.appendChild(img);
        imgWrapper.appendChild(badge);

        const cardInfo = document.createElement("div");
        cardInfo.className = "card-info";

        const titulo = document.createElement("h3");
        titulo.textContent = produto.nome;
        titulo.addEventListener("click", () => abrirDetalhesProduto(produto.id));

        const desc = document.createElement("p");
        desc.textContent = produto.descricao;

        const rodape = document.createElement("div");
        rodape.className = "card-rodape";

        const preco = document.createElement("span");
        preco.className = "preco";
        preco.textContent = formatarMoeda(produto.preco);

        const btnAdicionar = document.createElement("button");
        btnAdicionar.className = "btn-adicionar";
        btnAdicionar.textContent = textoBotao;
        btnAdicionar.addEventListener("click", () => {
            if (precisaAbrirModal) {
                abrirDetalhesProduto(produto.id);
            } else {
                adicionarAoCarrinho(produto.id);
            }
        });

        rodape.appendChild(preco);
        rodape.appendChild(btnAdicionar);
        cardInfo.appendChild(titulo);
        cardInfo.appendChild(desc);
        cardInfo.appendChild(rodape);

        card.appendChild(imgWrapper);
        card.appendChild(cardInfo);
        container.appendChild(card);
    });
}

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

    const opcoesWrapper = document.getElementById("detalhe-opcoes-wrapper");
    opcoesWrapper.innerHTML = "";

    const qtdBebidas = (produto.opcoes && produto.opcoes.length > 0) ? (produto.quantidadeBebidas || 1) : 0;

    for (let b = 0; b < qtdBebidas; b++) {
        const box = document.createElement("div");
        box.className = "detalhe-opcoes";

        const label = document.createElement("label");
        label.textContent = (produto.nomesBebidas && produto.nomesBebidas[b])
            ? produto.nomesBebidas[b]
            : (produto.tituloOpcao || "Escolha uma opção:");

        const select = document.createElement("select");
        select.className = "select-vazio select-bebida-item";

        const optPadrao = document.createElement("option");
        optPadrao.value = "";
        optPadrao.textContent = produto.placeholderOpcao || "Selecione o sabor...";
        optPadrao.disabled = true;
        optPadrao.selected = true;
        select.appendChild(optPadrao);

        produto.opcoes.forEach(opcao => {
            const opt = document.createElement("option");
            opt.value = opcao;
            opt.textContent = opcao;
            select.appendChild(opt);
        });

        select.addEventListener("change", () => {
            select.className = select.value === "" ? "select-vazio select-bebida-item" : "select-bebida-item";
        });

        box.appendChild(label);
        box.appendChild(select);
        opcoesWrapper.appendChild(box);
    }

    const lanchesWrapper = document.getElementById("detalhe-lanches-wrapper");
    lanchesWrapper.innerHTML = "";

    const temAdicionais = produto.adicionais && produto.adicionais.length > 0;
    const temRetiradas = produto.retiradas && produto.retiradas.length > 0;
    const qtdLanches = (temAdicionais || temRetiradas) ? (produto.quantidadeLanches || 1) : 0;

    for (let l = 0; l < qtdLanches; l++) {
        const containerAlvo = qtdLanches > 1 ? document.createElement("div") : lanchesWrapper;
        if (qtdLanches > 1) {
            containerAlvo.className = "bloco-lanche-combo";
            const tituloLanche = document.createElement("div");
            tituloLanche.className = "bloco-lanche-titulo";
            tituloLanche.textContent = (produto.nomesLanches && produto.nomesLanches[l])
                ? produto.nomesLanches[l]
                : `🍔 Lanche ${l + 1}`;
            containerAlvo.appendChild(tituloLanche);
        }

        if (temAdicionais) {
            const boxAdic = document.createElement("div");
            boxAdic.className = "detalhe-opcoes";

            const labelTitulo = document.createElement("label");
            labelTitulo.className = "titulo-adicionais";
            labelTitulo.textContent = `➕ Adicionais (${qtdLanches > 1 ? "Lanche " + (l + 1) : "Turbine seu lanche"}):`;
            boxAdic.appendChild(labelTitulo);

            const listaAdic = document.createElement("div");
            listaAdic.className = "lista-adicionais";

            produto.adicionais.forEach((adicional, idxAdic) => {
                const itemLabel = document.createElement("label");
                itemLabel.className = "item-adicional";

                const esq = document.createElement("div");
                esq.className = "item-adicional-esquerda";

                const cb = document.createElement("input");
                cb.type = "checkbox";
                cb.className = "cb-adicional-item";
                cb.dataset.lanche = l;
                cb.dataset.indice = idxAdic;

                const spanNome = document.createElement("span");
                spanNome.textContent = adicional.nome;

                const spanPreco = document.createElement("span");
                spanPreco.className = "item-adicional-preco";
                spanPreco.textContent = `+ ${formatarMoeda(adicional.preco)}`;

                esq.appendChild(cb);
                esq.appendChild(spanNome);
                itemLabel.appendChild(esq);
                itemLabel.appendChild(spanPreco);
                listaAdic.appendChild(itemLabel);
            });

            boxAdic.appendChild(listaAdic);
            containerAlvo.appendChild(boxAdic);
        }

        if (temRetiradas) {
            const boxRet = document.createElement("div");
            boxRet.className = "detalhe-opcoes";

            const labelTitulo = document.createElement("label");
            labelTitulo.className = "titulo-adicionais";
            labelTitulo.textContent = `➖ Retirar ingredientes (${qtdLanches > 1 ? "Lanche " + (l + 1) : "Opcional"}):`;
            boxRet.appendChild(labelTitulo);

            const listaRet = document.createElement("div");
            listaRet.className = "lista-adicionais";

            produto.retiradas.forEach((itemRetirar, idxRet) => {
                const itemLabel = document.createElement("label");
                itemLabel.className = "item-adicional";

                const esq = document.createElement("div");
                esq.className = "item-adicional-esquerda";

                const cb = document.createElement("input");
                cb.type = "checkbox";
                cb.className = "cb-retirada-item";
                cb.dataset.lanche = l;
                cb.dataset.indice = idxRet;

                const spanNome = document.createElement("span");
                spanNome.textContent = itemRetirar;

                const spanTag = document.createElement("span");
                spanTag.className = "item-retirada-tag";
                spanTag.textContent = "Grátis";

                esq.appendChild(cb);
                esq.appendChild(spanNome);
                itemLabel.appendChild(esq);
                itemLabel.appendChild(spanTag);
                listaRet.appendChild(itemLabel);
            });

            boxRet.appendChild(listaRet);
containerAlvo.appendChild(boxRet);
}
if (qtdLanches > 1) {
lanchesWrapper.appendChild(containerAlvo);
}
}
    const todosCheckboxesAdic = lanchesWrapper.querySelectorAll(".cb-adicional-item");
    todosCheckboxesAdic.forEach(cb => {
        cb.addEventListener("change", () => {
            let somaExtras = 0;
            todosCheckboxesAdic.forEach(item => {
                if (item.checked) {
                    const idx = parseInt(item.dataset.indice, 10);
                    if (produto.adicionais && produto.adicionais[idx]) {
                        somaExtras += produto.adicionais[idx].preco;
                    }
                }
            });
            precoEl.textContent = formatarMoeda(produto.preco + somaExtras);
        });
    });

    const btnAdicionarModal = document.getElementById("btn-detalhe-adicionar");
    btnAdicionarModal.onclick = () => {
        const selectsBebidas = opcoesWrapper.querySelectorAll(".select-bebida-item");
        const bebidasEscolhidas = [];

        for (let i = 0; i < selectsBebidas.length; i++) {
            if (!selectsBebidas[i].value || !produto.opcoes.includes(selectsBebidas[i].value)) {
                alert(selectsBebidas.length > 1
                    ? `Por favor, selecione o sabor da Bebida ${i + 1}.`
                    : "Por favor, selecione o sabor antes de adicionar ao pedido.");
                selectsBebidas[i].focus();
                return;
            }
            bebidasEscolhidas.push(selectsBebidas[i].value);
        }

        let valorTotalExtras = 0;
        let linhasCarrinho = [];
        let linhasWhatsApp = [];

        for (let l = 0; l < qtdLanches; l++) {
            const itensLanche = [];

            lanchesWrapper.querySelectorAll(`.cb-adicional-item[data-lanche="${l}"]:checked`).forEach(cb => {
                const idx = parseInt(cb.dataset.indice, 10);
                if (produto.adicionais && produto.adicionais[idx]) {
                    itensLanche.push(produto.adicionais[idx].nome);
                    valorTotalExtras += produto.adicionais[idx].preco;
                }
            });

            lanchesWrapper.querySelectorAll(`.cb-retirada-item[data-lanche="${l}"]:checked`).forEach(cb => {
                const idx = parseInt(cb.dataset.indice, 10);
                if (produto.retiradas && produto.retiradas[idx]) {
                    itensLanche.push("- " + produto.retiradas[idx]);
                }
            });

            if (itensLanche.length > 0) {
                if (qtdLanches > 1) {
                    linhasCarrinho.push({ titulo: `Lanche ${l + 1}: `, texto: itensLanche.join(", ") });
                    linhasWhatsApp.push(`   *Lanche ${l + 1}:*\n     ${itensLanche.join("\n     ")}`);
                } else {
                    linhasCarrinho.push({ titulo: "", texto: itensLanche.join(", ") });
                    linhasWhatsApp.push(`   ${itensLanche.join("\n   ")}`);
                }
            }
        }

        const opcaoTexto = bebidasEscolhidas.join(" + ");
        const detalhesZapTexto = linhasWhatsApp.join("\n");

        adicionarAoCarrinho(produto.id, opcaoTexto, valorTotalExtras, linhasCarrinho, detalhesZapTexto);
        document.getElementById("modal-produto").classList.remove("ativo");
    };

    document.getElementById("modal-produto").classList.add("ativo");
}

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
function adicionarAoCarrinho(id, opcaoTexto = "", valorExtras = 0, detalhesLinhas = [], detalhesZap = "") {
    const produto = produtos.find(p => p.id === id);
    if (!produto) return;

    const precoUnitarioTotal = Number((produto.preco + valorExtras).toFixed(2));
    const chaveItem = `${id}|${opcaoTexto}|${detalhesZap}`;
    const nomeExibicao = opcaoTexto ? `${produto.nome} (${opcaoTexto})` : produto.nome;
    const itemExistente = carrinho.find(item => item.chave === chaveItem);

    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        carrinho.push({
            chave: chaveItem,
            id: produto.id,
            nome: nomeExibicao,
            extrasLinhas: Array.isArray(detalhesLinhas) ? detalhesLinhas : [],
            extrasZap: detalhesZap,
            precoUnitario: precoUnitarioTotal,
            quantidade: 1
        });
    }

    atualizarCarrinho();
}

function alterarQuantidade(indice, delta) {
    const item = carrinho[indice];
    if (!item) return;

    item.quantidade += delta;

    if (item.quantidade <= 0) {
        carrinho.splice(indice, 1);
    }

    atualizarCarrinho();
}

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
    const subtotal = carrinho.reduce((soma, item) => soma + (item.precoUnitario * item.quantidade), 0);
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

    listaItensEl.innerHTML = "";

    if (carrinho.length === 0) {
        const pVazio = document.createElement("p");
        pVazio.className = "carrinho-vazio";
        pVazio.textContent = "Seu carrinho está vazio.";
        listaItensEl.appendChild(pVazio);
        return;
    }

    carrinho.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "item-carrinho";

        const infoDiv = document.createElement("div");
        infoDiv.className = "item-carrinho-info";

        const h4 = document.createElement("h4");
        h4.textContent = item.nome;
        infoDiv.appendChild(h4);

        if (item.extrasLinhas && item.extrasLinhas.length > 0) {
            const extrasDiv = document.createElement("div");
            extrasDiv.className = "item-carrinho-extras";
            item.extrasLinhas.forEach((linha, idxLinha) => {
                if (idxLinha > 0) extrasDiv.appendChild(document.createElement("br"));
                if (linha.titulo) {
                    const strong = document.createElement("strong");
                    strong.textContent = linha.titulo;
                    extrasDiv.appendChild(strong);
                }
                extrasDiv.appendChild(document.createTextNode(linha.texto));
            });
            infoDiv.appendChild(extrasDiv);
        }

        const spanPreco = document.createElement("span");
        spanPreco.textContent = formatarMoeda(item.precoUnitario * item.quantidade);
        infoDiv.appendChild(spanPreco);

        const controlesDiv = document.createElement("div");
        controlesDiv.className = "controles-qtd";

        const btnMenos = document.createElement("button");
        btnMenos.className = "btn-qtd";
        btnMenos.textContent = "-";
        btnMenos.addEventListener("click", () => alterarQuantidade(index, -1));

        const spanQtd = document.createElement("span");
        spanQtd.textContent = item.quantidade;

        const btnMais = document.createElement("button");
        btnMais.className = "btn-qtd";
        btnMais.textContent = "+";
        btnMais.addEventListener("click", () => alterarQuantidade(index, 1));

        controlesDiv.appendChild(btnMenos);
        controlesDiv.appendChild(spanQtd);
        controlesDiv.appendChild(btnMais);

        div.appendChild(infoDiv);
        div.appendChild(controlesDiv);
        listaItensEl.appendChild(div);
    });
}
const inputNome = document.getElementById("nome-cliente");
const erroNome = document.getElementById("erro-nome");
if (inputNome) {
    inputNome.addEventListener("input", () => {
        inputNome.classList.remove("campo-invalido");
        if (erroNome) erroNome.classList.remove("ativo");
    });
}

const inputEndereco = document.getElementById("endereco-cliente");
const erroEndereco = document.getElementById("erro-endereco");
if (inputEndereco) {
    inputEndereco.addEventListener("input", () => {
        inputEndereco.classList.remove("campo-invalido");
        if (erroEndereco) erroEndereco.classList.remove("ativo");
    });
}

const campoTipoEntrega = document.getElementById("tipo-entrega");
if (campoTipoEntrega) {
    campoTipoEntrega.addEventListener("change", (e) => {
        const grupoEndereco = document.getElementById("grupo-endereco");
        if (grupoEndereco) {
            grupoEndereco.style.display = e.target.value === "entrega" ? "flex" : "none";
        }
        if (inputEndereco) inputEndereco.classList.remove("campo-invalido");
        if (erroEndereco) erroEndereco.classList.remove("ativo");
        atualizarCarrinho();
    });
}

const campoPagamento = document.getElementById("forma-pagamento");
if (campoPagamento) {
    campoPagamento.addEventListener("change", (e) => {
        const grupoTroco = document.getElementById("grupo-troco");
        if (grupoTroco) {
            grupoTroco.style.display = e.target.value === "Dinheiro" ? "block" : "none";
        }
    });
}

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

const btnFinalizar = document.getElementById("btn-finalizar-whatsapp");
if (btnFinalizar) {
    btnFinalizar.addEventListener("click", () => {
        if (carrinho.length === 0) {
            alert("Adicione pelo menos um item ao carrinho antes de finalizar!");
            return;
        }

        const tipoEntrega = document.getElementById("tipo-entrega").value === "retirada" ? "retirada" : "entrega";
        const nome = sanitizarTexto(inputNome ? inputNome.value : "", 60);
        const endereco = sanitizarTexto(inputEndereco ? inputEndereco.value : "", 140);
        const formasPermitidas = ["Pix", "Cartão na Entrega", "Dinheiro"];
        const pagamentoRaw = document.getElementById("forma-pagamento").value;
        const pagamento = formasPermitidas.includes(pagamentoRaw) ? pagamentoRaw : "Pix";
        const troco = sanitizarTexto(document.getElementById("valor-troco").value, 20);
        const obs = sanitizarTexto(document.getElementById("observacoes-pedido").value, 200);

        let temErro = false;
        let primeiroCampoErro = null;

        if (nome.length < 2) {
            if (inputNome) inputNome.classList.add("campo-invalido");
            if (erroNome) erroNome.classList.add("ativo");
            temErro = true;
            primeiroCampoErro = inputNome;
        }

        if (tipoEntrega === "entrega" && endereco.length < 5) {
            if (inputEndereco) inputEndereco.classList.add("campo-invalido");
            if (erroEndereco) erroEndereco.classList.add("ativo");
            temErro = true;
            if (!primeiroCampoErro) primeiroCampoErro = inputEndereco;
        }

        if (temErro) {
            if (primeiroCampoErro) primeiroCampoErro.focus();
            return;
        }

        const abertaAgora = verificarHorarioFuncionamento();
        if (!abertaAgora) {
            const confirmarForaHorario = confirm("A loja está fechada no momento (Horário: " + TEXTO_HORARIO + "). Deseja enviar o pedido mesmo assim como agendamento?");
            if (!confirmarForaHorario) return;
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
            const produtoOriginal = produtos.find(p => p.id === item.id);
            if (!produtoOriginal) return;

            const qtdSegura = Math.max(1, Math.min(50, Math.floor(Number(item.quantidade) || 1)));
            const precoSeguro = Number(item.precoUnitario) >= produtoOriginal.preco ? Number(item.precoUnitario) : produtoOriginal.preco;
            const totalItem = Number((precoSeguro * qtdSegura).toFixed(2));

            subtotal += totalItem;
            mensagem += "• " + qtdSegura + "x " + item.nome + " - " + formatarMoeda(totalItem) + "\n";
            if (item.extrasZap) {
                mensagem += item.extrasZap + "\n";
            }
        });

        const taxaFinal = tipoEntrega === "entrega" ? TAXA_ENTREGA : 0;
        const totalFinal = Number((subtotal + taxaFinal).toFixed(2));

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

verificarHorarioFuncionamento();
renderizarCardapio();
atualizarCarrinho();
