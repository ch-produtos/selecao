const products = [
    { 
        id: 1, 
        title: "Piscina Inflável Redonda 1400 livros", 
        image: "https://http2.mlstatic.com/D_NQ_NP_2X_939877-MLA120072840884_112026-F.webp", 
        price: "R$ 139,90", 
        link: "https://meli.la/1Xd3zTp", platform: "shopee" 
    },
    { 
        id: 2, 
        title: "Air Fryer Dako 5 Litros Inox Digital 1700W Painel Touch 8 Funções e Cesto Antiaderente", 
        image: "https://http2.mlstatic.com/D_NQ_NP_2X_732957-MLA99645361406_122025-F.webp", price: "R$ 227,45", 
        link: "https://meli.la/2Bzg8ET", platform: "mercado-livre" 
    },
    { 
        id: 3, 
        title: "Piscina Banheira Inflável Infantil Redonda 450 Litros Mor Fundo Azul", 
        image: "https://http2.mlstatic.com/D_NQ_NP_2X_907981-MLB121709655583_112026-F-piscina-banheira-inflavel-infantil-redonda-450-litros-mor.webp", 
        price: "R$ 74,90", 
        link: "https://meli.la/1ewyRFb", platform: "shopee" 
    },
    { 
        id: 4, 
        title: "Parafusadeira 48 Volts Furadeira De Precisão C/ 2 Baterias Com Maleta Kit Completo", 
        image: "https://http2.mlstatic.com/D_NQ_NP_2X_762863-MLA117647627322_102026-F.webp", 
        price: "R$ 127,90", 
        link: "https://meli.la/2F5iYXw", platform: "mercado-livre" 
    },
    { 
        id: 5, 
        title: "Ventilador de Mesa 30cm Super Power, Mondial, 60W - VSP-30-B", 
        image: "https://http2.mlstatic.com/D_Q_NP_991408-MLA121906699333_112026-B.webp", 
        price: "R$ 149,90", 
        link: "https://meli.la/1yiQcLa", platform: "shopee" 
    },
    { 
        id: 6, 
        title: "Panela De Pressão Elétrica 5 Litros Kian Inox", 
        image: "https://http2.mlstatic.com/D_NQ_NP_851133-MLA99475264230_112025-OO.jpg", 
        price: "R$ 291,00", 
        link: "https://meli.la/2c5CPHw", platform: "mercado-livre" 
    },
    { 
        id: 7, 
        title: "Mini Ar Condicionado Portátil Climatizador De Ar Evaporativo USB Umidificador 500ml Ventilador De Mesa com Névoa Fina 2 Saídas Base Antiderrapante Para Quarto Escritório Home Office Rezzet", 
        image: "https://http2.mlstatic.com/D_Q_NP_875781-MLA119291804385_102026-B.webp", 
        price: "R$ 74,90", 
        link: "https://meli.la/1382Q9J", platform: "shopee" 
    },
    { 
        id: 8, 
        title: "Cadeira de Praia Dobrável LuvinCo em Aço para Lazer", 
        image: "https://http2.mlstatic.com/D_Q_NP_714833-MLA117433078313_092026-B.webp", 
        price: "R$ 69,90", 
        link: "https://meli.la/2SgkjMa", platform: "shopee" 
    },
    { 
        id: 9, 
        title: "Caixa Térmica 18 Litros Azul Mor", 
        image: "https://http2.mlstatic.com/D_Q_NP_656661-MLA99871079185_112025-B.webp", 
        price: "R$ 69,99", 
        link: "https://meli.la/1Nmgs2d", platform: "shopee" 
    },
    { 
        id: 10, 
        title: "Guarda Chuva Automático Sólar Reforçado Resistente ao Vento Abre e Fecha com Botão Proteção UV 1,06 m Dobrável Portátil para Bolsa Mochila e Viagem Preto", 
        image: "https://http2.mlstatic.com/D_Q_NP_847041-MLA121598914746_122026-B.webp", 
        price: "R$ 36,76", 
        link: "https://meli.la/1gboHN5", platform: "shopee" 
    }
];

function renderProducts(productsToRender) {
    const container = document.getElementById('product-container');
    container.innerHTML = ''; 

    if (productsToRender.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <strong>Nenhum produto encontrado</strong>
                <span>Tente buscar por outro termo ou altere o filtro de loja acima.</span>
            </div>
        `;
        return;
    }

    productsToRender.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        const isMercadoLivre = product.link.includes('https://meli.la');
        const storeClass = isMercadoLivre ? 'mercado-livre' : 'shopee';
        const btnText = isMercadoLivre ? 'Ver no Mercado Livre' : 'Ver na Shopee';

        card.innerHTML = `
            <div class="image-wrapper">
                <img src="${product.image}" alt="${product.title}" class="product-image" loading="lazy">
            </div>
            <div class="product-info">
                <h2 class="product-title" title="${product.title}">${product.title}</h2>
                <div class="price-block">
                    <span class="price-label">A partir de</span>
                    <p class="product-price">${product.price}</p>
                </div>
                <a href="${product.link}" target="_blank" rel="noopener noreferrer" class="btn ${storeClass}">
                    <span>${btnText}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7"></line>
                        <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                </a>
            </div>
        `;
        
        container.appendChild(card);
    });
}
function applyFilters() {
    const searchText = document.getElementById('search-input').value.toLowerCase();
    const platformFilter = document.getElementById('platform-filter').value;

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.title.toLowerCase().includes(searchText);
        const isMercadoLivre = product.link.includes('https://meli.la');
        const productPlatform = isMercadoLivre ? 'mercado-livre' : 'shopee';
        const matchesPlatform = platformFilter === 'all' || platformFilter === productPlatform;

        return matchesSearch && matchesPlatform;
    });

    renderProducts(filteredProducts);
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    document.getElementById('search-input').addEventListener('input', applyFilters);
    document.getElementById('platform-filter').addEventListener('change', applyFilters);
});