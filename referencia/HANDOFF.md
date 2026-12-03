# HANDOFF — Loja de roupas bordô (para o Claude Code)

> Nome provisório: **Ateliê Bordô** (nome final ainda não escolhido).
> Direção aprovada: **Proposta 1 · "Manifesto"** (Editorial Luxo europeu, público fashionista ousada).

## 1. O que já está pronto
- `index.html` — home da proposta Manifesto, HTML com estilos inline, estática e sem framework.
- `DESIGN.md` — guia visual completo (cores, tipografia, componentes, tokens CSS).
- `imagens/` — fotos da home. Os arquivos esperados são `look-trench.jpg`, `look-vermelho.jpg` e `look-preto.jpg`.

## 2. Estado atual da home
Seções, de cima para baixo: faixa de aviso, cabeçalho (menu / logo / busca-conta-sacola), hero dividido (bloco bordô com "Não peça licença." + foto), faixa de palavras, três categorias (Vestidos, Alfaiataria, Couro e cetim), seleção da estação (4 produtos), manifesto (bloco bordô escuro), Journal (3 matérias), rodapé.

Pendências no conteúdo:
- Os preços estão como `R$ 000`.
- Nome e logo provisórios.
- As fotos são provisórias (Unsplash); a ordem e o recorte devem ser trocados pelas fotos definitivas.
- Todos os links são âncoras (`#...`), ainda sem páginas reais.

## 3. Design (resumo; detalhe em DESIGN.md)
| Token | Hex |
|---|---|
| bordô principal | `#7A1427` |
| bordô escuro | `#3B0A14` / `#5E0F1F` |
| bordô claro | `#F1DADE` |
| creme (fundo) | `#FAF5F0` |
| areia | `#EFE6DC` |
| pedra (bordas) | `#D8CFC4` |
| grafite (texto) | `#1F1A1B` |
| dourado fosco | `#D9BC8C` (sobre escuro) |

- Títulos: **Cormorant Garamond** (400/500, itálico para ênfase). Corpo/UI: **Jost** (300/400/500).
- Rótulos: caixa alta, 11–12px, `letter-spacing: .18em`, peso 500.
- Cantos 0px, sem sombras, linhas finas de 1px, muito espaço vertical (144px entre seções).
- Tom de voz: confiante e provocador ("Não peça licença.", "Feita para ser vista.").

## 4. Pedido para o Claude Code
1. **Migrar a home para um projeto real.** Sugestão: Next.js (App Router) + Tailwind, ou Astro. Se a plataforma de venda for Nuvemshop/Shopify, converter para tema; confirmar com o dono antes.
2. Extrair os estilos inline para tokens (variáveis CSS ou `tailwind.config`) usando as cores e fontes acima.
3. Criar componentes: `Header`, `Hero`, `CategoryGrid`, `ProductCard`, `ManifestoBand`, `JournalGrid`, `Footer`.
4. Fazer a versão **responsiva** (hoje a grade de 3 e 4 colunas não colapsa no mobile; menu mobile em gaveta).
5. Criar as próximas páginas seguindo o `DESIGN.md`: Coleção/Categoria (filtros finos + grade), Produto (galeria, tamanhos, guia de medidas, "Complete o look"), Sacola e Checkout (Pix em destaque, frete por CEP), Sobre, Journal.
6. Acessibilidade: contraste AA, foco visível (contorno 2px bordô), `alt` descritivo nas fotos, alvos de toque ≥ 44px.
7. Performance: imagens em WebP com `loading="lazy"` (exceto o hero), fontes com `font-display: swap`.

## 5. Decisões em aberto (perguntar ao dono)
- Nome final e logo.
- Linha masculina ou só feminina.
- Plataforma de venda e pagamento.
- Fotos definitivas (banco de imagens próprio ou sessão de fotos).
