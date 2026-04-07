// Array de projetos
const projetos = [
    {
        id: 1,
        icone: "📚",
        titulo: "Plataforma de Catequese",
        descricao: "Lista de encontros, conteúdos e temas (Quaresma, Crisma, etc.), com um quiz interativo para jovens.",
        tecnologias: ["HTML", "CSS", "JavaScript"]
    },
    {
        id: 2,
        icone: "🏦",
        titulo: "Simulador de Empréstimos",
        descricao: "Simulação de parcelas (INSS, FGTS, etc.), cálculo automático de juros e exibição de valores mensais.",
        tecnologias: ["JavaScript"]
    },
    {
        id: 3,
        icone: "💰",
        titulo: "Controle Financeiro",
        descricao: "Cadastro de receitas e despesas, controle de empréstimos realizados e um dashboard com resumo financeiro.",
        tecnologias: ["HTML", "CSS", "JavaScript"]
    },
    {
        id: 4,
        icone: "📊",
        titulo: "Organizador de Clientes",
        descricao: "Cadastro de clientes, controle de serviços prestados e histórico do atendimento persistido.",
        tecnologias: ["JavaScript", "LocalStorage"]
    }
];

// Função que renderiza projetos no HTML dinamicamente
function renderizarProjetos() {
    // 1. Procurar o contêiner vazio no HTML (a seção de projetos)
    const container = document.getElementById("projects-container");
    
    // 2. Limpar o contêiner por segurança
    container.innerHTML = "";

    // 3. Iterar pelo nosso array e criar a estrutura visual
    projetos.forEach(projeto => {
        // Criação da Div raiz de cada cartão de projeto
        const card = document.createElement("div");
        card.className = "project-card";

        // Criação do HTML das tecnologias separadamente para o map+join funcionar bem
        const techBadges = projeto.tecnologias
            .map(tech => `<span class="tech-badge">${tech}</span>`)
            .join("");

        // Alimentação do conteúdo interno do cartão usando Template Literals
        card.innerHTML = `
            <div class="project-icon">${projeto.icone}</div>
            <h3 class="project-title">${projeto.titulo}</h3>
            <p class="project-description">${projeto.descricao}</p>
            <div class="project-techs">
                ${techBadges}
            </div>
        `;

        // 4. Acoplar esse novo cartão na página HTML real
        container.appendChild(card);
    });
}

// 5. Garantir que a renderização ocorra assim que o site carregar completamente
document.addEventListener("DOMContentLoaded", () => {
    // Chamamos a função ao inicializar a página
    renderizarProjetos();
});
