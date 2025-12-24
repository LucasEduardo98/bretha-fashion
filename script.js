console.log("Sistema Bretha Fashion Ativo!");

// 1. CARREGAMENTO DE COMPONENTES
async function loadComponent(id, file) {
    const el = document.getElementById(id);
    if (!el) return;
    try {
        const response = await fetch(file);
        const html = await response.text();
        el.innerHTML = html;
        if (id === 'main-footer') {
            const anoEl = document.getElementById('ano');
            if(anoEl) anoEl.textContent = new Date().getFullYear();
        }
    } catch (e) { console.error("Erro no componente:", file); }
}
loadComponent('main-header', 'header.html');
loadComponent('main-footer', 'footer.html');

// 2. CLIQUES GERAIS (Tamanhos e Miniaturas)
document.addEventListener('click', function (e) {
    // Lógica de Tamanho
    if (e.target.classList.contains('size-btn')) {
        const buttons = e.target.parentElement.querySelectorAll('.size-btn');
        buttons.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        console.log("Tamanho selecionado:", e.target.textContent);
    }

    // Lógica de Troca de Foto (Miniaturas)
    if (e.target.classList.contains('thumb-img')) {
        const mainImg = document.querySelector('.main-img');
        if (mainImg) {
            mainImg.src = e.target.src;
            console.log("Foto alterada");
        }
    }
});

// 3. CARROSSEL (Roda apenas se encontrar a classe na página)
const track = document.querySelector(".carousel-track");
if (track) {
    console.log("Carrossel detectado e inicializado.");
    let slideIndex = 0;
    const slides = document.querySelectorAll(".carousel-track img");
    
    const moveSlide = (step) => {
        slideIndex = (slideIndex + step + slides.length) % slides.length;
        track.style.transform = `translateX(-${slideIndex * 100}%)`;
    };

    document.querySelector(".prev")?.addEventListener('click', () => moveSlide(-1));
    document.querySelector(".next")?.addEventListener('click', () => moveSlide(1));
    setInterval(() => moveSlide(1), 5000);
}

// No seu script.js, adicione esta lógica para a Home:
async function carregarCatalogo() {
    const grid = document.getElementById('loja');
    if (!grid) return;

    try {
        const response = await fetch('produtos.json');
        const produtos = await response.json();

        grid.innerHTML = produtos.map(p => `
            <article class="product-card">
                <a href="produto.html?id=${p.id}" style="text-decoration: none; color: inherit;">
                    <img src="${p.imagens[0]}" alt="${p.titulo}">
                    <h4>${p.titulo}</h4>
                    <div class="info">Tamanho: ${p.tamanhos.join(', ')} • ${p.estado}</div>
                    <div class="price">R$ ${p.valor.toFixed(2).replace('.', ',')}</div>
                </a>
            </article>
        `).join('');
    } catch (e) { console.error("Erro ao carregar produtos", e); }
}

async function carregarDetalhesProduto() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    if (!id || !document.querySelector('.product-info')) return;

    try {
        const response = await fetch('produtos.json');
        const produtos = await response.json();
        const p = produtos.find(item => item.id === id);

        if (p) {
            // Preenche os textos
            document.querySelector('.product-info h1').textContent = p.titulo;
            document.querySelector('.product-price').textContent = `R$ ${p.valor.toFixed(2).replace('.', ',')}`;
            document.querySelector('.description-box p').textContent = p.descricao;
            document.querySelector('.brand-tag').textContent = p.categoria + " | " + p.estado;
            
            // Preenche a imagem principal
            document.querySelector('.main-img').src = p.imagens[0];

            // Preenche os tamanhos
            const sizeContainer = document.querySelector('.size-options');
            sizeContainer.innerHTML = p.tamanhos.map(t => `
                <button class="size-btn">${t}</button>
            `).join('');

            // Preenche as miniaturas
            const thumbContainer = document.querySelector('.thumb-list');
            thumbContainer.innerHTML = p.imagens.map(img => `
                <img src="${img}" class="thumb-img" alt="thumbnail">
            `).join('');
        }
    } catch (e) { console.error("Erro ao carregar detalhes", e); }
}

carregarDetalhesProduto();
// Chame a função após carregar o DOM
carregarCatalogo();