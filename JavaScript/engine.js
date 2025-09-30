// =============================
// Inicialização do DOM
// =============================
document.addEventListener("DOMContentLoaded", () => {

    // =============================
    // Lista de Heróis disponíveis
    // =============================
    const heros = [
        {nome: "Guerreiro1", src: "./img-hero/hero01.png"},
        {nome: "Guerreiro2", src: "./img-hero/hero02.png"},
        {nome: "Mago1", src: "./img-hero/hero03.png"},
        {nome: "Mago2", src: "./img-hero/hero04.png"},
        {nome: "Orc1", src: "./img-hero/hero05.png"},
        {nome: "Orc2", src: "./img-hero/hero06.png"},
        {nome: "Zumbi", src: "./img-hero/hero07.png"},
        {nome: "Ladino", src: "./img-hero/hero08.png"},
        {nome: "Anão", src: "./img-hero/hero09.png"},
        {nome: "Dracon", src: "./img-hero/hero10.png"},
    ];

    // =============================
    // Lista de Classificações
    // =============================
    const classificacoes = [
        {nome: "Ferro", src: "./img-hero/ferro.png"},
        {nome: "Bronze", src: "./img-hero/bronze.png"},
        {nome: "Prata", src: "./img-hero/prata.png"},
        {nome: "Ouro", src: "./img-hero/ouro.png"},
        {nome: "Platina", src: "./img-hero/platina.png"},
        {nome: "Ascendente", src: "./img-hero/ascendente.png"},
        {nome: "Imortal", src: "./img-hero/immortal.png"},
        {nome: "Radiante", src: "./img-hero/radiante.png"}
    ];

    // =============================
    // Função para determinar classificação pelo XP
    // =============================
    function getClassificacaoIndex(xp){
        if(xp < 1000) return 0;       // Ferro
        if(xp <= 2000) return 1;      // Bronze
        if(xp <= 5000) return 2;      // Prata
        if(xp <= 7000) return 3;      // Ouro
        if(xp <= 8000) return 4;      // Platina
        if(xp <= 9000) return 5;      // Ascendente
        if(xp <= 10000) return 6;     // Imortal
        return 7;                     // Radiante
    }

    // =============================
    // Seleção de elementos do DOM
    // =============================
    const heroSelection = document.getElementById("heroSelection"); // container dos heróis
    const heroNameInput = document.getElementById("heroName");      // input nome
    const heroLevelInput = document.getElementById("heroLevel");    // input level
    const heroXPInput = document.getElementById("heroXP");          // input XP
    const generateButton = document.getElementById("generateCard"); // botão gerar
    const heroCard = document.getElementById("heroCard");           // card gerado

    let selectedHero = null; // herói escolhido

    // =============================
    // Criação dinâmica das imagens de heróis
    // =============================
    heros.forEach(hero => {
        const img = document.createElement("img");
        img.src = hero.src;
        img.alt = hero.nome;
        img.classList.add("hero-img");

        // Evento de clique para selecionar herói
        img.addEventListener("click", () => {
            // Remove seleção de todos
            document.querySelectorAll(".hero-img").forEach(i => i.classList.remove("selected"));
            // Marca o herói clicado
            img.classList.add("selected");
            selectedHero = hero;
        });

        // Adiciona imagem ao container
        heroSelection.appendChild(img);
    });

    // =============================
    // Evento do botão "Gerar Classificação"
    // =============================
    generateButton.addEventListener("click", () => {

        // Se não tiver herói selecionado, alerta
        if(!selectedHero){
            alert("Selecione um herói primeiro!");
            return;
        }

        // Captura valores digitados ou usa padrão
        const nome = heroNameInput.value || selectedHero.nome;
        const nivel = heroLevelInput.value || 1;
        const xp = Number(heroXPInput.value) || 0;

        // Descobre classificação pelo XP
        const classificacaoIndex = getClassificacaoIndex(xp);
        const classificacao = classificacoes[classificacaoIndex];

        // =============================
        // Monta card do herói
        // =============================
        heroCard.innerHTML = `
        <div class="hero-img-section">
            <img src="${selectedHero.src}" alt="${nome}">
        </div>
        <div class="hero-info">
            <h2>${nome}</h2>
            <p>Nível: ${nivel}</p>
            <p>XP: ${xp}</p>
        </div>
        <div class="hero-classificacao">
            <p>${classificacao.nome}</p>
            <img src="${classificacao.src}" alt="${classificacao.nome}">
        </div>
        `;
    });
});
// =============================