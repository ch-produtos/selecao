const products = [
    {
        id: 1,
        title: "Varal De Chão Roupa Calcinha Grade 3 Andares Dobrável Portátil",
        image: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m7augbm6ixf693",
        price: "R$ 79,90",
        link: "https://s.shopee.com.br/7KzMCH2uq8",
        platform: "shopee"
    },
    {
        id: 2,
        title: "Carregador Portátil 20000mAh ANJGG Powerbank com Fio e Indução",
        image: "https://down-br.img.susercontent.com/file/sg-11134201-8258p-mrqj8l1jctms3c",
        price: "R$ 90,25",
        link: "https://s.shopee.com.br/70MVnc9jAe",
        platform: "shopee"
    },
    {
        id: 3,
        title: "Chave de Fenda Magnética com Caneta de Indução - Ferramenta Profissional para Eletricista",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820m3-mna9wz1ed6gx71",
        price: "R$ 13,99 - R$ 23,99",
        link: "https://s.shopee.com.br/A007N5ue8C",
        platform: "shopee"
    },
    {
        id: 4,
        title: "Tratamento Efeito Teia Resgate de Massa L'Oréal Paris Elseve Collagen® Lifter 300g",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820lh-mpmhn5d8dh4z68",
        price: "R$ 31,90",
        link: "https://s.shopee.com.br/6fjfOtdoIG",
        platform: "shopee"
    },
    {
        id: 5,
        title: "Óleo Finalizador Óleo Extraordinário, Anti Frizz, Protetor Térmico, L'Oréal Paris Elseve 100ml",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820m1-mvnjz2y8ei9s55",
        price: "R$ 36,90",
        link: "https://s.shopee.com.br/1ClSYf9gc",
        platform: "shopee"
    },
    {
        id: 6,
        title: "Cortina De led Fio De Fada 300 LED 3X3M 8 Modos Com Controle Para Decoração Quarto/Natal/Casamento",
        image: "https://down-br.img.susercontent.com/file/br-11134207-81z1k-me7jhbi32byad0",
        price: "R$ 25,15 - R$ 33,75",
        link: "https://s.shopee.com.br/1Li92z1M0M",
        platform: "shopee"
    },
    {
        id: 7,
        title: "Jogo de Lençol 400 Fios Extra Macio c/ Fronhas Ponto Palito Berço Solteiro Casal Queen King 02 e 03 Peças",
        image: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m6peqntiscvk4c",
        price: "R$ 14,89",
        link: "https://s.shopee.com.br/6L6p08Ieys",
        platform: "shopee"
    },
    {
        id: 8,
        title: "Protetor Para Colchão Impermeavel com Elastico em Toda Volta",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820lu-mskdryb6r47975",
        price: "R$ 31,90 - R$ 49,90",
        link: "https://s.shopee.com.br/BWBfUtdKZ",
        platform: "shopee"
    },
    {
        id: 9,
        title: "Cortina Blackout Para Quarto Sala Cozinha PVC Corta 100% Luz 2,80 Largura X 2,30 Altura Grande",
        image: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m84shxe4v8c1d9",
        price: "R$ 36,90 - R$ 69,89",
        link: "https://s.shopee.com.br/AKcxm6Isdd",
        platform: "shopee"
    },
    {
        id: 10,
        title: "Espelho Flame Com Moldura Em Couro Orgânico Hall Sala Closet Quarto Luxo",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820m8-ms35tbxdrqiu49",
        price: "R$ 48,02",
        link: "https://s.shopee.com.br/30qN2VrgJ1",
        platform: "shopee"
    },
    {
        id: 11,
        title: "40 Peças / 46 Peças Jogo De Chave Catraca Caixa De Ferramentas para Reparo de Carros / Conjuntos de Chaves",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820l9-mqt86n8incape7",
        price: "R$ 29,90 - R$ 32,99",
        link: "https://s.shopee.com.br/5qAYPgmRka",
        platform: "shopee"
    },
    {
        id: 12,
        title: "Máquina de Cortar Cabelo Dragão Aparador de Barba Masculino Sem Fio USB",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820m9-mnqfxvmmdwjo82",
        price: "R$ 20,98",
        link: "https://s.shopee.com.br/40iuEHyhd9",
        platform: "shopee"
    },
    {
        id: 13,
        title: "Fone de Ouvido Sem Fio Com Cancelamento De Ruído Bluetooth Pop-Up",
        image: "https://down-br.img.susercontent.com/file/sg-11134201-7rffm-m4f5wo6pi7mjaa",
        price: "R$ 42,89",
        link: "https://s.shopee.com.br/115IejfijJ",
        platform: "shopee"
    },
    {
        id: 14,
        title: "Carregador de Bateria 12V 6A Bivolt Inteligente Carro Moto Caminhão Automotivo 4Ah a 100Ah Com Função Reparo Display Digital Proteção Carga Emergencia Portátil Resistente Eficiente Multifuncional",
        image: "https://http2.mlstatic.com/D_NQ_NP_892828-MLA122304393953_112026-P.webp",
        price: "R$ 42,90",
        link: "https://meli.la/2cFNobT",
        platform: "mercado-livre"
    },
    {
        id: 15,
        title: "Carregador 30w Turbo Para iPhone 8 X Xr 11 12 13 14 Pro Max Fonte Usb C Cor Branca Dtimp",
        image: "https://http2.mlstatic.com/D_NQ_NP_826850-MLA116465697992_092026-P.webp",
        price: "R$ 44",
        link: "https://meli.la/2BATbYY",
        platform: "mercado-livre"
    },
    {
        id: 16,
        title: "Jogo 6 Toalhas Banho - 3 Banho, 3 Rosto Grande Macia Atacado",
        image: "https://http2.mlstatic.com/D_NQ_NP_874035-MLA120444591303_102026-P.webp",
        price: "R$ 74,98",
        link: "https://meli.la/2VpBDQ9",
        platform: "mercado-livre"
    },
    {
        id: 17,
        title: "Filtro De Linha Extensão Régua Elétrica Bivolt Usb Tipo C Preto 127/220v",
        image: "https://http2.mlstatic.com/D_NQ_NP_966957-MLB114597126661_072026-P.webp",
        price: "R$ 32,90",
        link: "https://meli.la/2YQ7yai",
        platform: "mercado-livre"
    },
    {
        id: 18,
        title: "Kit Jogo De Ferramentas Completo 122 Peças Com Soquetes Chaves Martelo Trena Alicate Bits Maleta TBNT13 The Black Tools",
        image: "https://http2.mlstatic.com/D_NQ_NP_666540-MLA114108111681_072026-P.webp",
        price: "R$ 74",
        link: "https://meli.la/22ogbm7",
        platform: "mercado-livre"
    },
    {
        id: 19,
        title: "Torneira Gourmet Flexível Cozinha Parede Vertical Preto Prata ES",
        image: "https://down-br.img.susercontent.com/file/br-11134211-81ztk-mko4906795oi61",
        price: "R$ 19,00",
        link: "https://s.shopee.com.br/1Li93gamU1",
        platform: "shopee"
    },
    {
        id: 20,
        title: "Guarda Sol Grande 2,40m Inclinável Praia Piscina Fps Bolsa Azul",
        image: "https://http2.mlstatic.com/D_Q_NP_2X_834539-MLB119476716086_112026-V.webp",
        price: "R$ 109,90",
        link: "https://meli.la/2GPjuCN",
        platform: "mercado-livre"
    },
    {
        id: 21,
        title: "Perfume Masculino Asad Bourbon 100ml marca Isabelle La Belle",
        image: "https://http2.mlstatic.com/D_Q_NP_2X_682372-MLA103217659554_012026-V.webp",
        price: "R$ 72,00",
        link: "https://meli.la/2ijqLBN",
        platform: "mercado-livre"
    },
    {
        id: 22,
        title: "Kit Jogo De Soquete Catraca 1/4 Com 46 Peças Aço Maleta Novo Prateado",
        image: "https://http2.mlstatic.com/D_Q_NP_2X_718294-MLB109235935132_042026-V.webp",
        price: "R$ 28,99",
        link: "https://meli.la/11Zgckv",
        platform: "mercado-livre"
    },
    {
        id: 23,
        title: "Whey Protein Concentrado 1kg Morango Dark Lab",
        image: "https://http2.mlstatic.com/D_Q_NP_2X_927988-MLA99469885866_112025-V.webp",
        price: "R$ 136,90",
        link: "https://meli.la/2QtQXfU",
        platform: "mercado-livre"
    },
    {
        id: 24,
        title: "3 Luminárias Emergência Elgin Recarregável Lampada 30 Leds",
        image: "https://http2.mlstatic.com/D_Q_NP_2X_728815-MLA100081720055_122025-V.webp",
        price: "R$ 44,90",
        link: "https://meli.la/31sprkA",
        platform: "mercado-livre"
    },
    {
        id: 25,
        title: "Kit Utensílios de Cozinha Silicone Cabo Madeira Resistente Calor Espátula Colher Antiaderente 4 5 ou 12 Peças",
        image: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m825wtnbx3oxdd",
        price: "R$ 18,90 - R$ 39,98",
        link: "https://s.shopee.com.br/2BHH1Y0g5D",
        platform: "shopee"
    },
    {
        id: 26,
        title: "Kit Cobre Leito Dupla Face Paris Queen 08 Peças Original",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820lv-msyiar87vbpi76",
        price: "R$ 130,73",
        link: "https://s.shopee.com.br/30qO13c31O",
        platform: "shopee"
    },
    {
        id: 27,
        title: "Varal De Chão Inox Reforçado Secalux Com Abas Dobrável Portátil Grande Roupas Apartamento",
        image: "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mhqehu6my0aq50",
        price: "R$ 64,89",
        link: "https://s.shopee.com.br/AUwOwmkJEh",
        platform: "shopee"
    },
    {
        id: 28,
        title: "Kit 3 Peças Colcha Cobre Leito Porta Travesseiro Casal Dupla Face Liso 100% Poliéster",
        image: "https://down-br.img.susercontent.com/file/br-11134201-7r98o-lr50p19ephhd20",
        price: "R$ 69,90",
        link: "https://s.shopee.com.br/2Vu7Q36dT7",
        platform: "shopee"
    },
    {
        id: 29,
        title: "Pano De Prato Estampado Bainha Kit Com 10 Peças",
        image: "https://down-br.img.susercontent.com/file/sg-11134201-23020-1kvzsp966gnv97",
        price: "R$ 37,99",
        link: "https://s.shopee.com.br/5VXizWDgKD",
        platform: "shopee"
    },
    {
        id: 30,
        title: "Porta Temperos Condimentos 12 Unidades Potes Vidro Base Giratória Preto Organizador Cozinha Dosador Sólar",
        image: "https://http2.mlstatic.com/D_Q_NP_2X_757032-MLA113687311946_072026-V.webp",
        price: "R$ 42,87",
        link: "https://meli.la/1Kgb6HH",
        platform: "mercado-livre"
    },
    {
        id: 31,
        title: "Carregador iPhone Turbo Tipo-C 20W + Cabo Lightining para IPhone Carga rápida",
        image: "https://down-br.img.susercontent.com/file/sg-11134201-7rbkw-lpcg9rytbas79a",
        price: "R$ 18,49",
        link: "https://s.shopee.com.br/115JdWkQRn",
        platform: "shopee"
    },
    {
        id: 32,
        title: "Jogo De Jarra 1100ml Diamond + 4 ou 6 Taças 340ml Diamond Suco Agua Transparente Luxo",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820lt-msljk0b3nzt353",
        price: "R$ 59,89",
        link: "https://s.shopee.com.br/AUwOwuybjy",
        platform: "shopee"
    },
    {
        id: 33,
        title: "Cabeceira de Cama Adesiva Kit Completo Estofada em Módulos - Envio Imediato",
        image: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m95dwt6t1lbt35",
        price: "R$ 23,60",
        link: "https://s.shopee.com.br/1W1aEMOTWD",
        platform: "shopee"
    },
    {
        id: 34,
        title: "Piscina Inflável Redonda 1400 livros",
        image: "https://http2.mlstatic.com/D_NQ_NP_2X_939877-MLA120072840884_112026-F.webp",
        price: "R$ 139,90",
        link: "https://meli.la/1Xd3zTp",
        platform: "shopee"
    },
    {
        id: 35,
        title: "Air Fryer Dako 5 Litros Inox Digital 1700W Painel Touch 8 Funções e Cesto Antiaderente",
        image: "https://http2.mlstatic.com/D_NQ_NP_2X_732957-MLA99645361406_122025-F.webp",
        price: "R$ 227,45",
        link: "https://meli.la/2Bzg8ET",
        platform: "mercado-livre"
    },
    {
        id: 36,
        title: "Piscina Banheira Inflável Infantil Redonda 450 Litros Mor Fundo Azul",
        image: "https://http2.mlstatic.com/D_NQ_NP_2X_907981-MLB121709655583_112026-F-piscina-banheira-inflavel-infantil-redonda-450-litros-mor.webp",
        price: "R$ 74,90",
        link: "https://meli.la/1ewyRFb",
        platform: "shopee"
    },
    {
        id: 37,
        title: "Parafusadeira 48 Volts Furadeira De Precisão C/ 2 Baterias Com Maleta Kit Completo",
        image: "https://http2.mlstatic.com/D_NQ_NP_2X_762863-MLA117647627322_102026-F.webp",
        price: "R$ 127,90",
        link: "https://meli.la/2F5iYXw",
        platform: "mercado-livre"
    },
    {
        id: 38,
        title: "Ventilador de Mesa 30cm Super Power, Mondial, 60W - VSP-30-B",
        image: "https://http2.mlstatic.com/D_Q_NP_991408-MLA121906699333_112026-B.webp",
        price: "R$ 149,90",
        link: "https://meli.la/1yiQcLa",
        platform: "shopee"
    },
    {
        id: 39,
        title: "Panela De Pressão Elétrica 5 Litros Kian Inox",
        image: "https://http2.mlstatic.com/D_NQ_NP_851133-MLA99475264230_112025-OO.jpg",
        price: "R$ 291,00",
        link: "https://meli.la/2c5CPHw",
        platform: "mercado-livre"
    },
    {
        id: 40,
        title: "Mini Ar Condicionado Portátil Climatizador De Ar Evaporativo USB Umidificador 500ml Ventilador De Mesa com Névoa Fina 2 Saídas Base Antiderrapante Para Quarto Escritório Home Office Rezzet",
        image: "https://http2.mlstatic.com/D_Q_NP_875781-MLA119291804385_102026-B.webp",
        price: "R$ 74,90",
        link: "https://meli.la/1382Q9J",
        platform: "shopee"
    },
    {
        id: 41,
        title: "Cadeira de Praia Dobrável LuvinCo em Aço para Lazer",
        image: "https://http2.mlstatic.com/D_Q_NP_714833-MLA117433078313_092026-B.webp",
        price: "R$ 69,90",
        link: "https://meli.la/2SgkjMa",
        platform: "shopee"
    },
    {
        id: 42,
        title: "Caixa Térmica 18 Litros Azul Mor",
        image: "https://http2.mlstatic.com/D_Q_NP_656661-MLA99871079185_112025-B.webp",
        price: "R$ 69,99",
        link: "https://meli.la/1Nmgs2d",
        platform: "shopee"
    },
    {
        id: 43,
        title: "Guarda Chuva Automático Sólar Reforçado Resistente ao Vento Abre e Fecha com Botão Proteção UV 1,06 m Dobrável Portátil para Bolsa Mochila e Viagem Preto",
        image: "https://http2.mlstatic.com/D_Q_NP_847041-MLA121598914746_122026-B.webp",
        price: "R$ 36,76",
        link: "https://meli.la/1gboHN5",
        platform: "shopee"
    },
    {
        id: 44,
        title: "Minoxidil 120ml",
        image: "https://http2.mlstatic.com/D_NQ_NP_2X_708095-MLB112502271131_052026-F-minoxil-barba-cabelo-tonico-crescimento-poderoso-120ml.webp",
        price: "R$ 26,55",
        link: "https://meli.la/1KjpXYi",
        platform: "mercado-livre"
    },
    {
        id: 45,
        title: "Kit 5 Cuecas Boxer Masculina Adulto Microfibra Forro 100% Algodão Cores Variadas",
        image: "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mggm6pd3rq4k8d@resize_w450_nl.webp",
        price: "R$ 27,80",
        link: "https://s.shopee.com.br/7KzNgIUFLM",
        platform: "shopee"
    },
    {
        id: 46,
        title: "Kit 10 ou 24 Cuecas Boxer Masculina de Microfibra Cueca MEN de Microfibra Confortável Cueca Box",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820mf-mqdoyhay9czk42.webp",
        price: "R$ 55,25",
        link: "https://s.shopee.com.br/AKczFpR5HR",
        platform: "shopee"
    },
    {
        id: 47,
        title: "Kit 5 Camisetas Poliéster DryFit Masculina Lisa Academia Corrida Casual Esportes Confortável",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820lt-mrkbzkmiswzq87.webp",
        price: "R$ 55,99",
        link: "https://s.shopee.com.br/60U05ug1Yn",
        platform: "shopee"
    },
    {
        id: 48,
        title: "Kit 3 e 2 Camiseta Gola Polo Masculina 100% Algodão Cores Basicas Coloridas Camisa Para Homem",
        image: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-mdda6zfjdq2a8f@resize_w450_nl.webp",
        price: "R$ 57",
        link: "https://s.shopee.com.br/5LEJIi0Epn",
        platform: "shopee"
    },
        {
        id: 49,
        title: "Principia Kit Protetor Solar Facial Ps-01 Fps60",
        image: "https://http2.mlstatic.com/D_NQ_NP_690342-MLA120266304738_112026-P.webp",
        price: "R$ 80,99",
        link: "https://meli.la/1a3uoZC",
        platform: "mercado-livre"
    },
    {
        id: 50,
        title: "Kit 12 Pares Meia Soquete Cano Curto Algodão Anti Chulé",
        image: "https://http2.mlstatic.com/D_NQ_NP_627422-MLB113777937812_072026-P.webp",
        price: "R$ 22,89",
        link: "https://meli.la/327VyE5",
        platform: "mercado-livre"
    },
    {
        id: 51,
        title: "Kit 6 Pares Meias Puma De Cano Médio Sport Original Algodão",
        image: "https://http2.mlstatic.com/D_NQ_NP_906506-MLB109961520833_042026-P.webp",
        price: "R$ 58,90",
        link: "https://meli.la/18WU1p9",
        platform: "mercado-livre"
    },
    {
        id: 52,
        title: "Mochila masculina Nike Heritage Backpack cor preta",
        image: "https://http2.mlstatic.com/D_NQ_NP_978443-MLA100057824091_122025-P.webp",
        price: "R$ 179,99",
        link: "https://meli.la/1S6QWit",
        platform: "mercado-livre"
    },
    {
        id: 53,
        title: "Kit 6 Cuecas Boxer Sem Costura Polo Wear Microfibra",
        image: "https://http2.mlstatic.com/D_NQ_NP_811713-MLB111942331663_052026-P.webp",
        price: "R$ 58,53",
        link: "https://meli.la/19vguoz",
        platform: "mercado-livre"
    },
    {
        id: 54,
        title: "Escova Secadora Taiff Gloss Rose 1200w - Bivolt",
        image: "https://http2.mlstatic.com/D_NQ_NP_971992-MLA120154253574_112026-P.webp",
        price: "R$ 181,27",
        link: "https://meli.la/1atrAGa",
        platform: "mercado-livre"
    },
    {
        id: 55,
        title: "Escova Flex De Fitagem Ricca Curls Cachos Mais Definidos Cor Azul E Rosa",
        image: "https://http2.mlstatic.com/D_NQ_NP_654811-MLA86875939875_062025-P.webp",
        price: "R$ 31,50",
        link: "https://meli.la/2DWcJbn",
        platform: "mercado-livre"
    },
    {
        id: 56,
        title: "Kit Principia para Rotina de Skincare Pele Sensível com Protetor Solar FPS 60",
        image: "https://http2.mlstatic.com/D_NQ_NP_761257-MLA108807654621_032026-P.webp",
        price: "R$ 98,14",
        link: "https://meli.la/28ePb7e",
        platform: "mercado-livre"
    },
    {
        id: 57,
        title: "Principia Kit 2 Gel De Limpeza Facial Gl-01",
        image: "https://http2.mlstatic.com/D_NQ_NP_608141-MLB121975141792_122026-P.webp",
        price: "R$ 81,00",
        link: "https://meli.la/2DHELHo",
        platform: "mercado-livre"
    },
    {
        id: 58,
        title: "Principia Kit Hidratação E Proteção Ch-01 + Ps-01 Fps 40 Todo Tipo De Pele Dia/noite",
        image: "https://http2.mlstatic.com/D_NQ_NP_694892-MLA91869923337_092025-P.webp",
        price: "R$ 68,89",
        link: "https://meli.la/2n25Hj6",
        platform: "mercado-livre"
    },
    {
        id: 59,
        title: "Cadeira Gamer Lancer Preta e Branca Healer",
        image: "https://http2.mlstatic.com/D_NQ_NP_951583-MLA105697862101_012026-P.webp",
        price: "R$ 499",
        link: "https://meli.la/2MgY3qZ",
        platform: "mercado-livre"
    },
    {
        id: 60,
        title: "Cadeira Gamer Lancer Preta Healer",
        image: "https://http2.mlstatic.com/D_NQ_NP_986648-MLA105118436464_012026-P.webp",
        price: "R$ 489,90",
        link: "https://meli.la/1sDc6AN",
        platform: "mercado-livre"
    },
    {
        id: 61,
        title: "Body Splash Wepink Obsessed Original 200ml",
        image: "https://http2.mlstatic.com/D_NQ_NP_973909-MLU72728922048_112023-P.webp",
        price: "R$ 48,07",
        link: "https://meli.la/1kfnr4D",
        platform: "mercado-livre"
    },
    {
        id: 62,
        title: "Perfume Obsessed 100ml - Wepink",
        image: "https://http2.mlstatic.com/D_NQ_NP_805405-MLU72637292885_112023-P.webp",
        price: "R$ 147,25",
        link: "https://meli.la/2YtdhWf",
        platform: "mercado-livre"
    },
    {
        id: 63,
        title: "Loção Hidratante Corporal 3 Ceramidas Hidratação 120h CeraVe 473ml",
        image: "https://http2.mlstatic.com/D_NQ_NP_721850-MLA120005044179_102026-P.webp",
        price: "R$ 88,99",
        link: "https://meli.la/12wfWWH",
        platform: "mercado-livre"
    },
    {
        id: 64,
        title: "Creme Hidratante Facial Corporal Pele Seca 3 Ceramidas CeraVe 454g",
        image: "https://http2.mlstatic.com/D_NQ_NP_769482-MLA118143543046_102026-P.webp",
        price: "R$ 96,93",
        link: "https://meli.la/1YZqSvP",
        platform: "mercado-livre"
    },
    {
        id: 65,
        title: "Creme Hidratante Facial Corporal Pele Seca 3 Ceramidas CeraVe 50g",
        image: "https://http2.mlstatic.com/D_NQ_NP_842508-MLA118143547398_102026-P.webp",
        price: "R$ 35,30",
        link: "https://meli.la/2Fxu7TY",
        platform: "mercado-livre"
    },
    {
        id: 66,
        title: "KERASTASE Óleo Capilar ReCARGA Cabelos Tingidos L'huile Chroma Absolu 75ml",
        image: "https://http2.mlstatic.com/D_NQ_NP_603379-MLA99927879879_112025-P.webp",
        price: "R$ 322",
        link: "https://meli.la/2vheTEb",
        platform: "mercado-livre"
    },
    {
        id: 67,
        title: "Kérastase Curl Manifesto Creme De Jour Fondamentale, Cabelo Cacheado e Encaracolado, 150ml",
        image: "https://http2.mlstatic.com/D_NQ_NP_798093-MLA99846731287_112025-P.webp",
        price: "R$ 256,86",
        link: "https://meli.la/1h64nQG",
        platform: "mercado-livre"
    },
    {
        id: 68,
        title: "Espelho Redondo de vidro com Led  frio e quente Moderno",
        image: "https://down-br.img.susercontent.com/file/br-11134207-81ztc-mjbmymaln7r72f",
        price: "R$ 31,90 - R$ 119,90",
        link: "https://s.shopee.com.br/3VmgkDoEDD",
        platform: "shopee"
    },
    {
        id: 69,
        title: "13 TWS Sem Fio Bluetooth 5.0 Air Pro 3 Fone De Ouvido Esportivo Com Microfone MING",
        image: "https://down-br.img.susercontent.com/file/sg-11134201-822xm-mo9xwm3n5zwscd",
        price: "R$ 20,99 - R$ 22,99",
        link: "https://s.shopee.com.br/6L6s7Spph5",
        platform: "shopee"
    },
    {
        id: 70,
        title: "Mini Processador Triturador Sem Fio Elétrico 250ML De Alimentos Para Legumes Alho Gengibre",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820mg-mnxpmvljjwucb8",
        price: "R$ 22,99",
        link: "https://s.shopee.com.br/6L6s7TpZAm",
        platform: "shopee"
    },
    {
        id: 71,
        title: "Fone Bluetooth Sem Fio De Ouvido  P9 TWS Macaron Headphone Fone de Ouvido  Envio Imediato",
        image: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-lomqjeb9ouk2cc",
        price: "R$ 22,99 - R$ 62,99",
        link: "https://s.shopee.com.br/AKd0srzrP0",
        platform: "shopee"
    },
    {
        id: 72,
        title: "Mini Umidificador Difusor Aromatizador Egg Portátil Usb Led Aromatizador De Ambiente Purificador De Ar Casa Escritório",
        image: "https://down-br.img.susercontent.com/file/sg-11134201-825am-mr8dslz05zpd88",
        price: "R$ 17,99 - R$ 18,99",
        link: "https://s.shopee.com.br/AKd0ssz2nT",
        platform: "shopee"
    },
    {
        id: 73,
        title: "Liquidificador Mondial L‑99 Turbo 550 W 3 Velocidades",
        image: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-mc83lzgst4gw71",
        price: "R$ 97,85",
        link: "https://s.shopee.com.br/1BOly4KLWW",
        platform: "shopee"
    },
    {
        id: 74,
        title: "Maquina De Barbear e Aparador Pelos Elétrico 3 Em 1",
        image: "https://down-br.img.susercontent.com/file/04527aa2d9d6a2e8d2b68d715f079947",
        price: "R$ 39,49",
        link: "https://s.shopee.com.br/7fcFi1hzw9",
        platform: "shopee"
    },
    {
        id: 75,
        title: "Espremedor Elétrico Laranja Limão Frutas Fazer Sucos Recarregável Usb Cozinha",
        image: "https://down-br.img.susercontent.com/file/sg-11134201-8259f-msgkvfvn2sju02",
        price: "R$ 51,99",
        link: "https://s.shopee.com.br/2qWzxCYJcl",
        platform: "shopee"
    },
    {
        id: 76,
        title: "Mangueira Jardim Reforçada Trançada Completa 05/10/15/20/25/30/35/50 Metros",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820m5-mldkkkytkpona7",
        price: "R$ 33,90",
        link: "https://s.shopee.com.br/9AR3UrwGaF",
        platform: "shopee"
    },
    {
        id: 77,
        title: "Mangueira de Jardim Trançada 3 Camadas de 05 a 40 Metros Pronta para Uso.",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820lg-mu77tas6d81v65",
        price: "R$ 39,99",
        link: "https://s.shopee.com.br/4LLnk1vvOu",
        platform: "shopee"
    },
    {
        id: 78,
        title: "Tapete Passadeira Corredor Quarto Sala Felpudo Várias Cores E Tamanhos",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820lf-mtz1sta57xtt5c",
        price: "R$ 15,90 - R$ 59,90",
        link: "https://s.shopee.com.br/3VmgkWTM0G",
        platform: "shopee"
    },
    {
        id: 79,
        title: "Mangueira de Jardim Anti-Torção e Anti-Dobras de 5 a 50 Metros",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820m3-mrt3kajsc2kmc8",
        price: "R$ 30,98",
        link: "https://s.shopee.com.br/1LiCAaIvew",
        platform: "shopee"
    },
    {
        id: 80,
        title: "Kit 2 Mesa de Cabeceira Retrô Compacta com Nicho para Quarto Casal ou Solteiro Palma",
        image: "https://down-br.img.susercontent.com/file/sg-11134201-7rd6k-lv8yit7piy8947",
        price: "R$ 48,90",
        link: "https://s.shopee.com.br/qlvZgkgoN",
        platform: "shopee"
    },
    {
        id: 81,
        title: "Jogo Copos Canelado e  Taças Versalhes Clear Jogo Com 6 ou 12 Peças",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820m0-mly1cwpgteroac",
        price: "R$ 31,44",
        link: "https://s.shopee.com.br/3LTGYIo2HH",
        platform: "shopee"
    },
    {
        id: 82,
        title: "Cortina PREMIUM 3,00x2,50 - Decoração Para Quarto, Sala & Escritório Janela Inteira Ótimo Caimento",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820l8-mp5iog93d5hibf",
        price: "R$ 37,49",
        link: "https://s.shopee.com.br/4B2NXsIqCO",
        platform: "shopee"
    },
    {
        id: 83,
        title: "Kit 05 Escova Raquete Flex Escova Mágica e Polvo Massageador de Silicone Touca de Cetim Beauty Flash",
        image: "https://down-br.img.susercontent.com/file/sg-11134201-822xr-mo8c5nfwkh6q4c",
        price: "R$ 24,90 - R$ 28,90",
        link: "https://s.shopee.com.br/4VfDwYY2KO",
        platform: "shopee"
    },
    {
        id: 84,
        title: "Carregador 168w  Para Celular Com Type C Tipo C",
        image: "https://down-br.img.susercontent.com/file/sg-11134201-7rdx6-mcrf8b13w0qfda",
        price: "R$ 25,88 - R$ 30,99",
        link: "https://s.shopee.com.br/4fye8soSWp",
        platform: "shopee"
    },
    {
        id: 85,
        title: "Jogo de 4 a 6 Taças de Vidro Diamond Cores Transparente Ambar Furta Cor Verde Azul Fume Bico De Jaca 330ml",
        image: "https://down-br.img.susercontent.com/file/sg-11134201-7rbm4-lqqc9g8sb9uq05",
        price: "R$ 30,94 - R$ 48,95",
        link: "https://s.shopee.com.br/5VXl8RbkSY",
        platform: "shopee"
    },
    {
        id: 86,
        title: "Touca de Cetim Dupla Face Ajustável + xuxinha",
        image: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m9q2klv05eki6b",
        price: "R$ 10,00",
        link: "https://s.shopee.com.br/6L6s7zkxTX",
        platform: "shopee"
    },
    {
        id: 87,
        title: "Kit Tapete Banheiro 3 Peças Pelo Baixo 100 Algodão Antiderrapante Felpudo",
        image: "https://down-br.img.susercontent.com/file/br-11134207-820me-mrkdjril5ddxaa",
        price: "R$ 26,99",
        link: "https://s.shopee.com.br/2gDZlKk2eP",
        platform: "shopee"
    },
    {
        id: 88,
        title: "Verde/Roxo/Branco Bomba Elétrica De Galão Universal Com Carregamento USB Para Galão Garrafão De Água Promoção",
        image: "https://down-br.img.susercontent.com/file/sg-11134201-825az-mwbi4l8uxa8gb7",
        price: "R$ 19,59 - R$ 39,90",
        link: "https://s.shopee.com.br/4VfDwjBrB7",
        platform: "shopee"
    },
    {
        id: 89,
        title: "Cabeceira Modular + Painel Ripado MDF Para Cama Box Casal King Queen",
        image: "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mhqba8eq6lfnfc",
        price: "R$ 27,89",
        link: "https://s.shopee.com.br/AAJahFEG5X",
        platform: "shopee"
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