// Lista expandida de produtos
const products = [
    {
        id: 1,
        title: "Fone de Ouvido Bluetooth Sem Fio TWS",
        image: "https://cdn.awsli.com.br/1500x1500/35/35541/produto/379680507/56000aef23f04009951110bae6cf5d65-twsdd8h4hk.jpg",
        price: "R$ 45,90",
        link: "https://shopee.com.br/SEU_LINK_AQUI",
        platform: "shopee" 
    },
    {
        id: 2,
        title: "Smartwatch Relógio Inteligente Esportivo",
        image: "https://http2.mlstatic.com/D_NQ_NP_2X_601086-MLA105614859580_012026-F.webp",
        price: "R$ 157,39",
        link: "https://meli.la/1S372mf",
        platform: "mercado-livre"
    },
    {
        id: 3,
        title: "Ring Light de Mesa com Tripé",
        image: "https://via.placeholder.com/300x250?text=Ring+Light",
        price: "R$ 35,00",
        link: "https://shopee.com.br/SEU_LINK_AQUI",
        platform: "shopee"
    },
    {
        id: 4,
        title: "Fritadeira Elétrica Air Fryer 4L",
        image: "https://via.placeholder.com/300x250?text=Air+Fryer",
        price: "R$ 299,90",
        link: "https://mercadolivre.com.br/SEU_LINK_AQUI",
        platform: "mercado-livre"
    },
    {
        id: 5,
        title: "Kit 12 Pincéis de Maquiagem Profissional",
        image: "https://via.placeholder.com/300x250?text=Kit+Pinceis",
        price: "R$ 22,50",
        link: "https://shopee.com.br/SEU_LINK_AQUI",
        platform: "shopee"
    },
    {
        id: 6,
        title: "SSD Kingston 480GB - Mais velocidade para o PC",
        image: "https://via.placeholder.com/300x250?text=SSD+480GB",
        price: "R$ 185,00",
        link: "https://mercadolivre.com.br/SEU_LINK_AQUI",
        platform: "mercado-livre"
    },
    {
        id: 7,
        title: "Luminária de Mesa 3D Lua Cheia",
        image: "https://via.placeholder.com/300x250?text=Luminaria+Lua",
        price: "R$ 49,90",
        link: "https://shopee.com.br/SEU_LINK_AQUI",
        platform: "shopee"
    },
    {
        id: 8,
        title: "Garrafa Térmica Inox com Termômetro Digital",
        image: "https://via.placeholder.com/300x250?text=Garrafa+Termica",
        price: "R$ 29,99",
        link: "https://shopee.com.br/SEU_LINK_AQUI",
        platform: "shopee"
    }
];

// Função para renderizar os produtos na tela
function renderProducts() {
    const container = document.getElementById('product-container');
    
    // Limpa o container antes de renderizar (útil se você for atualizar a lista dinamicamente depois)
    container.innerHTML = ''; 

    products.forEach(product => {
        // Cria o elemento principal do card
        const card = document.createElement('div');
        card.className = 'product-card';
        
        // Define as cores e textos do botão baseado na plataforma
        const isShopee = product.platform === 'shopee';
        const btnClass = isShopee ? 'btn shopee' : 'btn mercado-livre';
        const btnText = isShopee ? 'Ver na Shopee' : 'Ver no Mercado Livre';

        // Monta a estrutura HTML interna do card
        card.innerHTML = `
            <img src="${product.image}" alt="${product.title}" class="product-image">
            <div class="product-info">
                <h2 class="product-title">${product.title}</h2>
                <p class="product-price">${product.price}</p>
                <a href="${product.link}" target="_blank" rel="noopener noreferrer" class="${btnClass}">
                    ${btnText}
                </a>
            </div>
        `;
        
        // Adiciona o card ao container principal
        container.appendChild(card);
    });
}

// Executa a função quando a página carregar
document.addEventListener('DOMContentLoaded', renderProducts);