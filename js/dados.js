/* Catálogo de demonstração do protótipo.
   Peças, fichas técnicas e textos são ilustrativos; preço fica nulo até a faixa ser definida.
   Fotos: Unsplash provisório (lista em FOTOS.md). */

window.AB = window.AB || {};

AB.foto = function (id, w, h) {
  var u = "https://images.unsplash.com/photo-" + id + "?auto=format&q=72&w=" + w;
  if (h) u += "&h=" + h + "&fit=crop&crop=faces,center";
  return u;
};
AB.srcset = function (id, larguras) {
  return larguras.map(function (w) { return AB.foto(id, w) + " " + w + "w"; }).join(", ");
};

/* Cores das amostras: tokens do DESIGN.md §2 */
AB.CORES = {
  bordo:    { nome: "Bordô",    hex: "#7A1427" },
  vinho:    { nome: "Vinho",    hex: "#5E0F1F" },
  preto:    { nome: "Preto",    hex: "#0E0A0B" },
  grafite:  { nome: "Grafite",  hex: "#1F1A1B" },
  areia:    { nome: "Areia",    hex: "#EFE6DC" },
  cru:      { nome: "Cru",      hex: "#FAF5F0" },
  caramelo: { nome: "Caramelo", hex: "#B8935A" }
};

AB.TAMANHOS = ["PP", "P", "M", "G", "GG"];

AB.COLECOES = {
  todas:        { nome: "Todas as peças", titulo: "Todas as <em>peças</em>", texto: "A coleção inteira, sem filtro. Escolha pelo que você quer provocar." },
  novidades:    { nome: "Novidades", titulo: "Acabou de <em>chegar</em>", texto: "As peças mais novas do ateliê. Poucas unidades, nenhuma repetição." },
  "outono-milao": { nome: "Outono Milão", titulo: "Outono <em>Milão</em>", texto: "Lã fria, ombros marcados e o bordô no lugar do preto. Alfaiataria para quem chega antes de entrar." },
  "noite-paris":  { nome: "Noite Paris", titulo: "Noite <em>Paris</em>", texto: "Cetim, fenda e nenhum pedido de desculpas. Para a hora em que a cidade acende." },
  essenciais:   { nome: "Essenciais", titulo: "Os <em>essenciais</em>", texto: "As peças que seguram todo o resto. Corte preciso, cor que atravessa estações." },
  vestidos:     { nome: "Vestidos", titulo: "<em>Vestidos</em>", texto: "Do cetim que reflete a luz ao crepe que cai reto. Feitos para ser vistos." },
  alfaiataria:  { nome: "Alfaiataria", titulo: "<em>Alfaiataria</em>", texto: "Blazers oversized, trench e sobretudo. A estrutura que sustenta a atitude." },
  "couro-e-cetim": { nome: "Couro e cetim", titulo: "Couro e <em>cetim</em>", texto: "Os dois materiais que não passam despercebidos. Use juntos, se tiver coragem." }
};
AB.ABAS = ["todas", "novidades", "outono-milao", "noite-paris", "essenciais", "vestidos", "alfaiataria", "couro-e-cetim"];

AB.PRODUTOS = [
  {
    id: "vestido-cetim-vinho", nome: "Vestido de cetim vinho", preco: null, novo: true,
    categoria: "vestidos", colecoes: ["noite-paris", "couro-e-cetim"], material: "Cetim",
    cores: ["vinho", "preto"], esgotados: ["GG"],
    fotos: ["1765229279443-f9eec8ba945b", "1765229279658-7335ee3cdaf5"], foco: ["center 30%", "center 35%"],
    alt: ["Modelo com vestido longo de cetim vinho com fenda alta, em um bar à meia-luz", "Modelo de vestido de cetim vinho apoiada no balcão de um bar"],
    descricao: "Cetim encorpado que acompanha o corpo sem apertar. Alças finas, decote reto e uma fenda que começa alta. Para quem não pretende passar a noite sentada.",
    composicao: "Cetim 97% poliéster, 3% elastano. Forro 100% viscose.",
    cuidados: ["Lavar à mão em água fria", "Não torcer", "Passar do avesso em temperatura baixa"]
  },
  {
    id: "blazer-oversized-areia", nome: "Blazer oversized areia", preco: null, novo: true,
    categoria: "alfaiataria", colecoes: ["outono-milao", "essenciais"], material: "Lã fria",
    cores: ["areia", "grafite"], esgotados: [],
    fotos: ["1747815065172-a3234582223e", "1747814896387-2a41ca4a7247"], foco: ["center 25%", "center 25%"],
    alt: ["Modelo com blazer oversized areia sobre os ombros, em estúdio claro", "Modelo de blazer oversized areia com a mão no bolso"],
    descricao: "Ombros largos, comprimento abaixo do quadril e um único botão. O blazer que transforma jeans em decisão.",
    composicao: "Lã fria 70% lã, 30% poliéster. Forro 100% viscose.",
    cuidados: ["Lavagem a seco", "Pendurar em cabide largo", "Vaporizar em vez de passar"]
  },
  {
    id: "sobretudo-preto", nome: "Sobretudo longo preto", preco: null, novo: false,
    categoria: "alfaiataria", colecoes: ["outono-milao", "essenciais"], material: "Lã",
    cores: ["preto"], esgotados: ["PP"],
    fotos: ["1790802222952-eb7e610de0d1", "1790802206504-b7b0ab0046d5"], foco: ["center 30%", "center 30%"],
    alt: ["Modelo caminhando na rua com sobretudo longo preto e vestido slip", "Modelo de sobretudo preto olhando o celular em uma rua da cidade"],
    descricao: "Corte reto até a canela, lapela larga e bolsos embutidos. Por cima de cetim, de couro ou de nada mais.",
    composicao: "Tecido 80% lã, 20% poliamida. Forro 100% viscose.",
    cuidados: ["Lavagem a seco", "Escovar no sentido do pelo", "Guardar com capa de tecido"]
  },
  {
    id: "trench-coat-cru", nome: "Trench coat cru", preco: null, novo: false,
    categoria: "alfaiataria", colecoes: ["outono-milao", "essenciais"], material: "Gabardine",
    cores: ["cru", "caramelo"], esgotados: [],
    fotos: ["1761416064126-b5a240cf1a02", "1692180142575-c31fcd106b5b"], foco: ["center 30%", "center 30%"],
    alt: ["Modelo com trench coat cru passando em frente a uma loja com decoração de outono", "Modelo de trench coat encostada em uma estrutura metálica na cidade"],
    descricao: "O clássico, sem nostalgia: abotoamento duplo, cinto de amarrar e pala nas costas. Fica melhor aberto.",
    composicao: "Gabardine 100% algodão. Forro 100% viscose.",
    cuidados: ["Lavar à mão em água fria", "Secar à sombra", "Passar em temperatura média"]
  },
  {
    id: "vestido-longo-fenda", nome: "Vestido longo com fenda", preco: null, novo: false,
    categoria: "vestidos", colecoes: ["noite-paris"], material: "Crepe",
    cores: ["bordo", "preto"], esgotados: [],
    fotos: ["1651676642063-48b592790a83", "1651676642296-f7339117ec15"], foco: ["center 30%", "center 30%"],
    alt: ["Modelo com vestido longo vermelho de fenda, ao ar livre entre pedras", "Modelo de vestido longo vermelho caminhando ao ar livre"],
    descricao: "Crepe com caimento pesado, decote em V e fenda lateral. Um vestido que entra na sala um segundo antes de você.",
    composicao: "Crepe 100% poliéster. Forro 100% viscose.",
    cuidados: ["Lavar à mão em água fria", "Secar à sombra", "Passar do avesso"]
  },
  {
    id: "vestido-midi-bordo", nome: "Vestido midi bordô", preco: null, novo: true,
    categoria: "vestidos", colecoes: ["outono-milao"], material: "Malha canelada",
    cores: ["bordo"], esgotados: ["M"],
    fotos: ["1791630763375-37a84beb8829", "1772987226137-33b331342a28"], foco: ["center 25%", "center 25%"],
    alt: ["Modelo com vestido midi bordô apoiada em um balcão de madeira, em sala iluminada", "Modelo de vestido bordô em movimento junto à janela"],
    descricao: "Malha canelada que desenha sem marcar. Gola alta, manga longa e comprimento no meio da canela. Com bota alta, vira outra pessoa.",
    composicao: "Malha 92% viscose, 8% elastano.",
    cuidados: ["Lavar à mão em água fria", "Secar na horizontal", "Não usar secadora"]
  },
  {
    id: "blazer-preto-estruturado", nome: "Blazer preto estruturado", preco: null, novo: false,
    categoria: "alfaiataria", colecoes: ["essenciais"], material: "Lã fria",
    cores: ["preto", "bordo"], esgotados: [],
    fotos: ["1624468483080-ca4ccba6e27b", "1730715145730-51b8ab36851e"], foco: ["center 20%", "center 25%"],
    alt: ["Modelo ruiva com blazer preto estruturado em fundo claro", "Modelo de blazer preto diante de um prédio branco"],
    descricao: "Ombreira firme, cintura marcada e lapela em ponta. O blazer de quem decide a pauta da reunião.",
    composicao: "Lã fria 70% lã, 30% poliéster. Forro 100% viscose.",
    cuidados: ["Lavagem a seco", "Pendurar em cabide largo", "Vaporizar em vez de passar"]
  },
  {
    id: "saia-couro-mini", nome: "Saia de couro mini", preco: null, novo: true,
    categoria: "couro-e-cetim", colecoes: ["couro-e-cetim", "noite-paris"], material: "Couro",
    cores: ["grafite", "bordo"], esgotados: [],
    fotos: ["1750032627218-b6b5ae6b0411", "1750032413868-04968f201deb"], foco: ["center 40%", "center 45%"],
    alt: ["Modelo com saia mini de couro contra uma parede clara", "Modelo de saia mini e blusa branca em pose descontraída"],
    descricao: "Couro macio, cintura alta e zíper invisível nas costas. Curta o bastante para ser assunto.",
    composicao: "Couro ovino. Forro 100% viscose.",
    cuidados: ["Limpeza especializada em couro", "Não molhar", "Guardar longe do sol"]
  },
  {
    id: "vestido-preto-alcas", nome: "Vestido preto de alças", preco: null, novo: false,
    categoria: "vestidos", colecoes: ["noite-paris", "essenciais"], material: "Cetim",
    cores: ["preto"], esgotados: [],
    fotos: ["1743079701830-c4a45ddc11a1", "1606049925382-6badf6de768e"], foco: ["center 30%", "center 30%"],
    alt: ["Modelo com vestido preto de alças perto de uma parede de pedra", "Modelo de vestido preto caminhando na calçada durante o dia"],
    descricao: "O vestido preto que ninguém confunde com outro: cetim fosco, alças cruzadas e costas abertas.",
    composicao: "Cetim 97% poliéster, 3% elastano.",
    cuidados: ["Lavar à mão em água fria", "Não torcer", "Passar do avesso"]
  },
  {
    id: "vestido-cetim-caramelo", nome: "Vestido de cetim caramelo", preco: null, novo: true,
    categoria: "vestidos", colecoes: ["couro-e-cetim"], material: "Cetim",
    cores: ["caramelo", "grafite"], esgotados: ["PP"],
    fotos: ["1704775990154-b87562565d4c", "1704775989614-8435994e4e97"], foco: ["center 30%", "center 30%"],
    alt: ["Modelo com vestido de cetim caramelo segurando uma bolsa de palha", "Modelo com vestido de cetim em fundo marrom"],
    descricao: "Cetim com brilho de seda e corte enviesado, que acompanha o movimento. De dia com tênis, à noite com tudo.",
    composicao: "Cetim 100% poliéster.",
    cuidados: ["Lavar à mão em água fria", "Secar à sombra", "Passar do avesso em temperatura baixa"]
  },
  {
    id: "blusa-babados-bordo", nome: "Blusa de babados bordô", preco: null, novo: false,
    categoria: "couro-e-cetim", colecoes: ["essenciais", "couro-e-cetim"], material: "Cetim",
    cores: ["bordo", "cru"], esgotados: [],
    fotos: ["1793802153679-5110e40c4779", "1765229279946-f265fa703385"], foco: ["center 25%", "center 30%"],
    alt: ["Modelo com blusa bordô de babados e os braços erguidos acima da cabeça", "Modelo de cetim vermelho em fundo escuro"],
    descricao: "Babados no decote e nos punhos, tecido que pega a luz. Com saia de couro, fecha a conta.",
    composicao: "Cetim 100% poliéster.",
    cuidados: ["Lavar à mão em água fria", "Secar em cabide", "Passar do avesso"]
  }
];

AB.produto = function (id) {
  for (var i = 0; i < AB.PRODUTOS.length; i++) if (AB.PRODUTOS[i].id === id) return AB.PRODUTOS[i];
  return null;
};

AB.MATERIAS = [
  {
    id: "como-usar-bordo-sem-medo", titulo: "Como usar bordô sem medo", secao: "Cor",
    linhaFina: "O bordô não é uma cor de inverno. É uma cor de decisão. Três maneiras de levar para o dia a dia.",
    foto: "1772987226137-33b331342a28", foco: "center 28%", alt: "Modelo com vestido bordô de fenda alta em movimento junto a uma janela",
    leitura: "4 min",
    corpo: [
      ["p", "Existe um medo antigo do bordô: o de parecer arrumada demais, séria demais, inverno demais. O medo faz sentido só até a primeira vez que você usa a cor no lugar do preto. A partir daí, o preto começa a parecer a escolha de quem não quis escolher."],
      ["h2", "1. Um bloco, não um detalhe"],
      ["p", "O bordô funciona melhor em quantidade. Um vestido inteiro, um blazer, um sobretudo. Pequenos toques espalhados (o lenço, o cinto, a unha) viram ruído. Uma peça grande vira assinatura."],
      ["h2", "2. Com neutros quentes"],
      ["p", "Areia, cru, caramelo e grafite deixam o bordô respirar. O cinza frio apaga; o branco óptico briga. Pense nas cores de uma fachada antiga ao fim da tarde."],
      ["q", "O bordô não pede desculpas. Ele só entra."],
      ["h2", "3. Repetir a cor no rosto"],
      ["p", "Um batom no mesmo tom fecha o look sem precisar de mais nada. É o truque mais antigo da alfaiataria europeia: a cor aparece duas vezes, e a segunda vez parece intenção."]
    ],
    pecas: ["vestido-midi-bordo", "blazer-preto-estruturado", "blusa-babados-bordo"]
  },
  {
    id: "alfaiataria-a-europeia", titulo: "Alfaiataria à europeia: o guia", secao: "Guia",
    linhaFina: "Ombro, comprimento e caimento. As três medidas que separam um blazer comum de um blazer que fala por você.",
    foto: "1732210571808-a667140c289a", foco: "center 35%", alt: "Mulher de óculos escuros e casaco claro em uma rua de cidade europeia",
    leitura: "6 min",
    corpo: [
      ["p", "Nas ruas de Milão e Paris, a alfaiataria feminina abandonou a ideia de terno de escritório faz tempo. O blazer virou peça de rua: grande, solto, usado por cima de qualquer coisa."],
      ["h2", "O ombro manda"],
      ["p", "No oversized, a costura do ombro cai alguns centímetros para fora. No estruturado, ela termina exatamente onde o seu ombro termina, com ombreira firme. Escolha uma linha e vá até o fim: o meio-termo parece erro de tamanho."],
      ["h2", "O comprimento decide a proporção"],
      ["p", "Blazer abaixo do quadril pede calça reta ou saia curta. Blazer na cintura pede cintura alta. Sobretudo até a canela pede bota, sempre."],
      ["q", "Alfaiataria não é uniforme. É estrutura para a atitude."],
      ["h2", "Caimento é tecido"],
      ["p", "Lã fria cai reto e não amassa; gabardine segura a forma; linho aceita o amassado como charme. Antes do modelo, olhe a etiqueta."]
    ],
    pecas: ["blazer-oversized-areia", "sobretudo-preto", "trench-coat-cru"]
  },
  {
    id: "tres-looks-para-a-noite", titulo: "Três looks para a noite", secao: "Looks",
    linhaFina: "Jantar, festa e a saída que ninguém planejou. Uma peça-chave para cada uma.",
    foto: "1786205381068-8d221b5e2d5f", foco: "center 45%", alt: "Mulher de vestido preto agachada em uma faixa de pedestres à noite",
    leitura: "3 min",
    corpo: [
      ["p", "A noite pede menos peças e mais intenção. Três situações, três escolhas que não precisam de acessório para funcionar."],
      ["h2", "O jantar"],
      ["p", "Vestido de cetim vinho, sobretudo preto por cima e o sobretudo fica aberto. Na mesa, só o cetim aparece."],
      ["h2", "A festa"],
      ["p", "Vestido longo com fenda e sandália fina. A fenda faz o trabalho; o resto fica quieto."],
      ["q", "Feita para ser vista. Inclusive no escuro."],
      ["h2", "A saída sem plano"],
      ["p", "Saia de couro mini, blusa de babados e blazer estruturado. Funciona no bar, na galeria e no táxi de volta."]
    ],
    pecas: ["vestido-cetim-vinho", "vestido-longo-fenda", "saia-couro-mini"]
  },
  {
    id: "cetim-de-dia", titulo: "Cetim de dia, sem cerimônia", secao: "Tecido",
    linhaFina: "O tecido da noite tem endereço novo: a calçada, às dez da manhã.",
    foto: "1651402397795-5b1912f6c538", foco: "center 40%", alt: "Mulher caminhando em uma calçada de cidade durante o dia",
    leitura: "3 min",
    corpo: [
      ["p", "Cetim à luz do dia é a combinação que mais assusta e a que mais funciona. O segredo é tirar a solenidade: tênis, tricô grosso, blazer largo."],
      ["h2", "Contraste de textura"],
      ["p", "Brilho com fosco. O cetim pede companhia áspera: lã, couro, malha canelada. Cetim com cetim é festa; cetim com lã é estilo."],
      ["q", "Brilho de dia é uma decisão, não um acidente."],
      ["h2", "Cor de terra"],
      ["p", "Caramelo, areia e grafite são os tons de cetim que atravessam o dia sem parecer que você não voltou para casa."]
    ],
    pecas: ["vestido-cetim-caramelo", "blazer-oversized-areia", "vestido-preto-alcas"]
  }
];

AB.materia = function (id) {
  for (var i = 0; i < AB.MATERIAS.length; i++) if (AB.MATERIAS[i].id === id) return AB.MATERIAS[i];
  return null;
};

AB.MEDIDAS = [
  ["PP", "34", "80–84", "62–66", "88–92"],
  ["P", "36", "84–88", "66–70", "92–96"],
  ["M", "38–40", "88–94", "70–76", "96–102"],
  ["G", "42", "94–100", "76–82", "102–108"],
  ["GG", "44", "100–106", "82–88", "108–114"]
];
