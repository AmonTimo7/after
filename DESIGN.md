# DESIGN.md — Loja de Roupas | Editorial Luxo Europeu em Bordô

> Nome: **AFTER** (03/12/2026; antes "Vittoria Audace", "Vittoria Pestana", "Vitória Pestana" e "Vênus"). Assinatura: AFTER em caixa alta espaçada no cabeçalho, "After" grande no rodapé e monograma AF, sempre na Cormorant Garamond
> Direção aprovada: **A — Editorial Luxo**, com curadoria de moda de estilo europeu.

## 1. Conceito
Uma loja que parece uma revista de moda. Poucas coisas na tela, muito espaço em branco, fotografia grande e tipografia serifada. O bordô é a assinatura; o restante é creme, areia e grafite. A sensação é de ateliê europeu: Paris, Milão, Lisboa, Copenhague. Elegância discreta, sem excesso.

**Público:** a fashionista ousada. Mulher que gosta de se destacar, aposta em peças marcantes, mistura alfaiataria europeia com atitude, e quer ser notada sem parecer exagerada.

**Palavras-chave:** ousada, sofisticada, marcante, confiante, editorial.
**Tom de voz:** confiante e provocador, com elegância. Frases curtas e afirmativas. Exemplos: "Não peça licença.", "Feita para ser vista.", "O bordô é uma atitude." Nada de gritaria promocional.

**Equilíbrio:** luxo editorial na base, ousadia nos contrastes: tipografia gigante, bordô profundo em blocos de impacto na home (hero e banners editoriais), recortes e cortes inesperados nas fotos, preto e dourado como acentos.

## 2. Paleta

| Token | Hex | Uso |
|---|---|---|
| `--bordo-900` | `#3B0A14` | Rodapé, títulos sobre claro, hover escuro |
| `--bordo-700` | `#5E0F1F` | Hover de botão |
| `--bordo-600` (principal) | `#7A1427` | Botões primários, links, selos |
| `--bordo-100` | `#F1DADE` | Fundos suaves, chips selecionados |
| `--creme` | `#FAF5F0` | Fundo principal |
| `--areia` | `#EFE6DC` | Seções alternadas, placeholders de foto |
| `--pedra` | `#D8CFC4` | Bordas e divisores |
| `--grafite` | `#1F1A1B` | Texto principal |
| `--cinza-500` | `#7A7173` | Só elementos não textuais e texto ≥ 24px (4,4:1 no creme, abaixo do AA para texto corrido) |
| `--cinza-700` | `#5E5557` | Preço e texto secundário (6,7:1 no creme). Adicionado em 27/11/2026 |
| `--dourado-fosco` | `#B8935A` | Detalhes finos, linhas, selo "Novo" (uso mínimo). Texto dourado só sobre `--bordo-900`/preto (6:1) ou em tamanho grande sobre `--bordo-600` (3,8:1) |
| `--erro` | `#B3261E` | Só para erros de formulário |

**Psicologia das cores (30/11/2026)**
- **Bordô (desejo, poder, ação):** só onde a cliente decide: botões de compra, sacola com peças, tamanho escolhido ou sob o mouse, links de destaque.
- **Creme e areia (calma, confiança, luxo silencioso):** fundos e as garantias perto da compra (envio, frete grátis, Pix, devolução em 7 dias), para baixar a ansiedade.
- **Grafite e preto (autoridade, sofisticação):** texto e preço.
- **Bordô-100 (afeto, confirmação):** estados selecionados e filtros ativos.
- **Dourado (exclusividade):** só sobre fundo escuro e em pouco lugar.

**Botões pela intenção (30/11/2026)**
- **Fichas de tamanho:** normal = creme com contorno pedra; mouse = contorno e letra bordô; escolhido = bordô cheio, letra creme; esgotado = cinza, riscado, contorno pontilhado.
- **Comprar** (`.btn-primario.btn-compra`: Adicionar à sacola, Finalizar compra, Confirmar pedido): degradê bordô vivo, ícone, brilho que atravessa no mouse. Desejo e urgência.
- **Explorar** (`.btn-secundario`: Ver coleção, Ver vestidos…): contorno neutro que se enche de bordô no mouse. Curiosidade que vira convite.
- **Sobre foto ou bloco bordô** (`.btn-creme`): creme sólido, contraste máximo; no mouse vira bordô-100.
- **Confiança**: cadeado + "Pagamento seguro, feito na página do provedor" embaixo do Confirmar pedido.

**Degradês (30/11/2026)**
- `--grad-bordo` (brilho radial no canto: bordô-600 → bordô-700 → bordô-900): botões primários, faixa da newsletter, bloco do manifesto, aviso de "adicionado", contador da sacola.
- `--grad-bordo-fundo` (radial: bordô-700 → bordô-900 → preto): rodapé.
- `--grad-creme` (creme → areia → bordô-100) e `--grad-areia` (bordô-100 → areia → creme): faixa de benefícios, "Compre o look", capítulos, vitrine do menu, resumo do checkout.
- Escurecido das fotos da hero com tom bordô. Nunca degradê em texto.

**Regras**
- 70% creme/areia, 20% grafite, 8% bordô, 2% dourado.
- Bordô em botões, links, linhas finas e no rodapé. Para a ousadia: permitido em blocos grandes de impacto na home (hero, banner editorial, faixa de manifesto), nunca na área de produtos.
- Preto `#0E0A0B` permitido em seções de contraste (ex.: banner "Noite") combinado com bordô e dourado.
- Fundo da página nunca é branco puro; usar creme.
- Contraste mínimo WCAG AA.

## 3. Tipografia (atualizada em 30/11/2026: "mais moderno")

- **Marca:** só o nome *AFTER* (logo, assinatura do rodapé) e o monograma AF usam *Cormorant Garamond* (`--font-marca`), o F do monograma em itálico.
- **Todo o resto:** *Bricolage Grotesque* (`--font-display` e `--font-ui`), peso 400 nos títulos e no corpo, 500 nos rótulos.
- Títulos com tracking negativo forte (-0.03em a -0.045em), line-height 1.05. Sem itálico: o destaque de palavra (`em`) vira **cor bordô**.
- **Rótulos e menu:** caixa alta, `letter-spacing: 0.12em`, 11–12px, peso 500.

| Elemento | Desktop | Mobile |
|---|---|---|
| Hero | até 132px | 15vw |
| H2 seção | 48px | 30px |
| Nome de produto | 18px | 16px |
| Corpo | 16px | 16px |
| Rótulo/menu | 12px | 11px |

## 4. Layout e espaço
- Base de 8px. Escala: `8, 16, 24, 40, 64, 96, 144`.
- Container 1360px; margens 24px (mobile) / 72px (desktop).
- Respiro vertical entre seções: 144px desktop, 72px mobile.
- Composição assimétrica estilo revista: imagem grande de um lado, texto pequeno do outro; textos alinhados à esquerda; títulos podem sobrepor parte da foto.
- Grade de produtos: 2 colunas (mobile), 3 (desktop) com fotos grandes; destaque ocasional de 1 item ocupando 2 colunas.

## 5. Formas e detalhes
- **Cantos (30/11/2026):** botões e fichas de tamanho em **pílula** (`--pilula: 999px`); setas, fechar e marcadores do look em círculo; opções de pagamento e itens do look com 18px. **Fotos e cartões de produto continuam retos (0px).**
- **Linhas:** 1px `--pedra`; uso de filetes finos como separadores, ao estilo de impresso.
- **Sombras:** nenhuma. Profundidade só por cor e espaço.
- **Imagem:** proporção 3:4 em produtos, 16:10 em campanhas, sem molduras.
- **Numeração editorial:** seções com "01 — Coleção", "02 — Essenciais", em rótulo pequeno.

## 6. Componentes

**Botão primário:** pílula em degradê bordô, texto creme em caixa alta, ícone quando é compra; no mouse clareia, sobe 2px e passa um brilho.
**Botão secundário:** pílula com borda 1px grafite e tracinho; no mouse vira bordô sólido com texto creme e o tracinho cresce.
**Link de texto:** caixa alta pequena com sublinhado fino de 1px; hover vira bordô.

**Cabeçalho:** faixa fina no topo ("Envio para todo o Brasil · Frete grátis acima de R$ 399"). Logo centralizada em serifada, espaçada. Menu em caixa alta à esquerda (Novidades, Coleções, Essenciais, Journal; só linha feminina, confirmado em 27/11/2026), busca/conta/sacola à direita. Fixo, fundo creme, linha fina embaixo ao rolar. Um fio bordô de 1px corre sob o menu seguindo o mouse e repousa no item da página atual; em "Coleções" desce uma vitrine com as coleções em foto (aprovado em 30/11/2026).

**Card de produto:** foto 3:4 sem borda; ao passar o mouse, troca para a segunda foto. Abaixo: nome em corpo regular, preço em cinza escuro, cores como pequenos círculos. Sem botão chamativo; "Ver" discreto. Selo "Novo" como texto dourado pequeno.

**Filtros:** barra fina horizontal com menus suspensos (Tamanho, Cor, Preço, Material). Seleção ativa com sublinhado bordô.

**Sacola lateral:** painel creme à direita, tipografia serifada no total, botão bordô "Finalizar compra".

**Rodapé (30/11/2026):** faixa de newsletter em `--bordo-600` ("Receba as novidades antes de todo mundo", campo só com linha inferior) e rodapé dividido: foto de rua europeia à esquerda, `--bordo-900` à direita com assinatura "After", monograma AF e colunas Ajuda, Maison, Contato e Pagamento.

## 7. Páginas
1. **Home:** hero "Campanha" (aprovada em 30/11/2026: 3 fotos que trocam a cada 7s, título que sobe linha por linha, nomes das coleções com barrinha de progresso, botão Pausar). Corpo "Boutique + Lookbook" (30/11/2026): capítulos por categoria com foto fixa que troca na rolagem e 3 peças em cada; "Mais desejadas" numeradas com tamanho direto na foto; faixa de benefícios (só fatos: envio, frete grátis acima de R$ 399, Pix, devolução em 7 dias pelo CDC); "Compre o look" com marcadores na foto; manifesto em bloco bordô ao lado de foto; Journal em fileira que desliza.
2. **Coleção/Categoria:** título grande, filtros finos, grade ampla, descrição curta no topo.
3. **Produto:** galeria grande (fotos empilhadas no desktop), nome, preço, cores, tamanhos com guia de medidas, composição do tecido, cuidados, "Complete o look".
4. **Journal:** artigos de estilo e guia de combinações (bom para SEO).
5. **Sobre:** história da marca, curadoria, origem das peças.
6. **Checkout:** simples, Pix em destaque, cálculo de frete por CEP.

## 8. Fotografia e conteúdo (estilo europeu)
- Cenários de ruas e fachadas de cidades europeias, interiores claros, luz natural suave.
- Paleta de roupas: tons terrosos, bege, off-white, preto, azul-marinho e o bordô como cor de destaque.
- Modelos com atitude: olhar direto, poses fortes, batom bordô, salto, óculos escuros, casacos estruturados, couro, vermelho vinho, brilho de cetim.
- Enquadramentos ousados: cortes inesperados, close em detalhes, tipografia grande sobre a foto, muito espaço negativo.
- Peças-chave para destacar: blazers oversized, vestidos de cetim, saias de couro, trench coats, botas altas, acessórios marcantes.
- Fotos de detalhe do tecido e do corte (lã, linho, algodão, seda).
- Nomes de coleção em tom europeu: "Outono Milão", "Linho Lisboa", "Noite Paris".
- Imagens em WebP, lazy loading, 2 versões por produto (frente e detalhe/ambiente).
- Evitar: sobreposição de stickers, selos coloridos e banners de promoção berrantes.

## 9. Movimento
- Fade + 12px de subida ao entrar na tela (500ms, `ease-out`).
- Hover de imagem: troca suave de foto, sem zoom exagerado.
- Hero estático ou com transição lenta (≥ 6s). Respeitar `prefers-reduced-motion`.

## 10. Acessibilidade e performance
- Contraste AA, foco visível (contorno 2px bordô, offset 3px), alvos de toque ≥ 44px.
- Alt text descritivo em todas as fotos.
- LCP < 2,5s; fontes com `font-display: swap`; poucas famílias carregadas.

## 11. Tokens CSS

```css
:root {
  --bordo-900: #3B0A14;
  --bordo-700: #5E0F1F;
  --bordo-600: #7A1427;
  --bordo-100: #F1DADE;
  --creme: #FAF5F0;
  --areia: #EFE6DC;
  --pedra: #D8CFC4;
  --grafite: #1F1A1B;
  --cinza-500: #7A7173;
  --cinza-700: #5E5557;
  --dourado-fosco: #B8935A;

  --font-marca: "Cormorant Garamond", Georgia, serif; /* só o nome e o monograma */
  --font-display: "Bricolage Grotesque", sans-serif;
  --font-ui: "Bricolage Grotesque", sans-serif;
  --grad-bordo: radial-gradient(130% 160% at 0% 0%, var(--bordo-600), var(--bordo-700) 48%, var(--bordo-900));
  --grad-creme: linear-gradient(160deg, var(--creme), var(--areia) 55%, var(--bordo-100));

  --radius: 0;
  --container: 1360px;
  --space-section: 144px;
}
body { background: var(--creme); color: var(--grafite); font-family: var(--font-ui); font-weight: 300; line-height: 1.7; }
h1, h2, h3 { font-family: var(--font-display); font-weight: 400; line-height: 1.1; letter-spacing: -0.01em; }
.label { font-size: 12px; letter-spacing: .16em; text-transform: uppercase; font-weight: 500; }
.btn-primario { background: var(--bordo-600); color: var(--creme); padding: 18px 40px; border-radius: 0;
  text-transform: uppercase; letter-spacing: .16em; font-size: 12px; font-weight: 500; }
.btn-primario:hover { background: var(--bordo-700); }
.btn-secundario { border: 1px solid var(--grafite); padding: 18px 40px; text-transform: uppercase; letter-spacing: .16em; font-size: 12px; }
.btn-secundario:hover { background: var(--grafite); color: var(--creme); }
```

## 12. Pendências
- Nome e logo (sugestão: wordmark em serifada espaçada, caixa alta)
- ~~Linha masculina~~: só feminina (27/11/2026)
- Faixa de preço (em aberto). Origem: marca própria com inspiração europeia (27/11/2026); local de fabricação em aberto
- Plataforma (Nuvemshop, Shopify, WooCommerce ou site próprio)
- Banco de imagens ou sessão de fotos própria
