const WHATSAPP = "5554997007345";
const $ = (s) => document.querySelector(s);
const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

const exemplos = [
    {
        aba: "Academia",
        url: "https://vicenzocioato.github.io/academia-lp/",
        nome: "Landing Page — Academia",
        descricao: "Página focada em conversão para academias, apresentando proposta, planos e chamada para ação.",
        tom: "#ff3b30",
        destaques: ["Estrutura voltada a captação de alunos", "Responsivo para celular e desktop", "Contato rápido"]
    },
    {
        aba: "Catálogo de Carros",
        url: "https://vicenzocioato.github.io/catalogo-carros/",
        nome: "Catálogo de Veículos",
        descricao: "Vitrine digital para apresentação de veículos com navegação visual e consulta direta.",
        tom: "#7db8ff",
        destaques: ["Exibição organizada de veículos", "Layout limpo e fácil de navegar", "Ideal para lojas e revendas"]
    }
];

const planos = [
    ["Landing Page", 300, "Uma página para apresentar o negócio e receber contatos."],
    ["Painel com operações", 800, "Área administrativa para cadastrar, editar e excluir informações."],
    ["Sistema com pagamentos", 1200, "Sistema em que seu cliente paga pelo site. Taxas da operadora não inclusas."],
];
const adicionais = [
    ["Manutenção mensal", 60, "Correções e pequenas atualizações depois da entrega.", true],
    ["Documentação aprofundada", 50, "Guia detalhado de como o projeto funciona e como usar."],
];

function mostrar(i) {
    const e = exemplos[i];
    document.querySelectorAll(".abas button").forEach((b, k) => b.setAttribute("aria-selected", k === i));
    $(".janela").style.setProperty("--tom", e.tom);
    $(".endereco").textContent = e.url;

    const linkExterno = $(".abrir-externo");
    linkExterno.href = e.url;

    const iframe = $(".embed-projeto");
    iframe.src = e.url;
    iframe.title = `Prévia de ${e.nome}`;

    $(".projeto-titulo").textContent = e.nome;
    $(".projeto-descricao").textContent = e.descricao;

    const lista = $(".projeto-destaques");
    lista.replaceChildren(...e.destaques.map((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        return li;
    }));
}

exemplos.forEach((e, i) => {
    const b = document.createElement("button");
    b.setAttribute("role", "tab");
    b.textContent = e.aba;
    b.onclick = () => mostrar(i);
    $(".abas").append(b);
});
mostrar(0);

function opcao(destino, tipo, [nome, preco, legenda, mensal], marcado) {
    const l = document.createElement("label");
    l.innerHTML = `<input type="${tipo}" name="${destino}"><span>${nome}<small>${legenda}</small></span><b>${brl(preco)}${mensal ? "/mês" : ""}</b>`;
    const input = l.querySelector("input");
    input.checked = marcado;
    Object.assign(input.dataset, { nome, preco, mensal: mensal ? 1 : "" });
    input.onchange = calcular;
    $("#" + destino).append(l);
}

function calcular() {
    const escolhas = [...document.querySelectorAll("#precos input:checked")];
    const soma = (m) => escolhas.filter((x) => !!x.dataset.mensal === m).reduce((t, x) => t + Number(x.dataset.preco), 0);
    const unico = soma(false);
    const mensal = soma(true);
    $("#valor").textContent = brl(unico);
    $("#mensal").textContent = mensal
        ? `Projeto cobrado uma vez, mais ${brl(mensal)} por mês de manutenção.`
        : "Projeto cobrado uma vez, sem manutenção mensal.";
    const texto = `Olá! Quero um orçamento: ${escolhas.map((x) => x.dataset.nome).join(", ")}. Estimativa: ${brl(unico)}${mensal ? ` + ${brl(mensal)}/mês` : ""}.`;
    $("#enviar").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

planos.forEach((p, i) => opcao("bases", "radio", p, i === 0));
adicionais.forEach((a) => opcao("extras", "checkbox", a, false));
calcular();

const links = [...document.querySelectorAll("nav a")];
const espia = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((a) => a.classList.toggle("on", a.hash === "#" + e.target.id));
}), { rootMargin: "-45% 0px -45% 0px" });
document.querySelectorAll("section").forEach((s) => espia.observe(s));

const passos = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    [...e.target.children].forEach((li, i) => setTimeout(() => li.classList.add("visto"), i * 250));
    passos.unobserve(e.target);
}), { threshold: 0.4 });
passos.observe($("ol"));

addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    $("#progress").style.setProperty("--sp", max > 0 ? scrollY / max : 0);
}, { passive: true });

if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const dot = $("#cursor");
    const ring = $("#ring");
    let x = -100, y = -100, rx = x, ry = y;
    document.documentElement.classList.add("has-cursor");
    addEventListener("pointermove", (e) => {
        x = e.clientX;
        y = e.clientY;
        ring.classList.toggle("on", !!e.target.closest("a, button, label, summary"));
    }, { passive: true });
    const quadro = () => {
        rx += (x - rx) * 0.18;
        ry += (y - ry) * 0.18;
        dot.style.transform = `translate(${x}px, ${y}px)`;
        ring.style.transform = `translate(${rx}px, ${ry}px)`;
        requestAnimationFrame(quadro);
    };
    quadro();
}