export type Produto = {
    id: number;
    nome: string;
    categoria: string;
    preco: number;
    estoque: number;

};


export const produtos: Produto[] = [

    {
        id: 1,
        nome: "Notebook Positivo Motion Q232A",
        categoria: "Computadores",
        preco: 1299,
        estoque: 8,
    },
    {
        id: 2,
        nome: "Mouse Multilaser Básico USB",
        categoria: "Acessórios",
        preco: 19.9,
        estoque: 15,
    },
    {
        id: 3,
        nome: "Teclado Multilaser Slim USB",
        categoria: "Acessórios",
        preco: 39.9,
        estoque: 6,
    },
    {
        id: 4,
        nome: 'Monitor AOC LED 18,5"',
        categoria: "Monitores",
        preco: 399,
        estoque: 0,
    },
    {
        id: 5,
        nome: "Impressora HP DeskJet 2774",
        categoria: "Impressoras",
        preco: 349,
        estoque: 4,
    },
    {
        id: 6,
        nome: "Webcam Multilaser WC045",
        categoria: "Acessórios",
        preco: 59.9,
        estoque: 12,
    },
    {
        id: 7,
        nome: "Fone de Ouvido Bluetooth JBL Tune 500BT",
        categoria: "Acessórios",
        preco: 159.9,
        estoque: 2,
    },
    {
        id: 8,
        nome: "Monitor LG UltraWide 29''",
        categoria: "Monitores",
        preco: 899.9,
        estoque: 0,
    },
    {
        id: 9,
        nome: "Mouse Gamer Redragon Cobra",
        categoria: "Periféricos",
        preco: 129.9,
        estoque: 10,
    },
    {
        id: 10,
        nome: "Teclado Mecânico HyperX Alloy",
        categoria: "Periféricos",
        preco: 349.9,
        estoque: 6,
    },
    {
        id: 11,
        nome: "SSD Kingston NV2 1TB",
        categoria: "Armazenamento",
        preco: 429.9,
        estoque: 0,
    },
    {
        id: 12,
        nome: "HD Externo Seagate 2TB",
        categoria: "Armazenamento",
        preco: 379.9,
        estoque: 7,
    },
    {
        id: 13,
        nome: "Notebook Dell Inspiron 15",
        categoria: "Notebooks",
        preco: 3299.9,
        estoque: 3,
    },
    {
        id: 14,
        nome: "Caixa de Som JBL Flip 6",
        categoria: "Áudio",
        preco: 599.9,
        estoque: 4,
    },
    {
        id: 15,
        nome: "Roteador TP-Link Archer C6",
        categoria: "Redes",
        preco: 249.9,
        estoque: 0,
    },
    {
        id: 16,
        nome: "Smartwatch Amazfit Bip 5",
        categoria: "Wearables",
        preco: 459.9,
        estoque: 11,
    },
    {
        id: 17,
        nome: "Tablet Samsung Galaxy Tab A9",
        categoria: "Tablets",
        preco: 1199.9,
        estoque: 0,
    },
];
