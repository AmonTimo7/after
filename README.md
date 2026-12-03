# AFTER — protótipo navegável

Loja de moda feminina em estilo editorial europeu, bordô como assinatura. Fase de ideia:
HTML, CSS e JS puros, sem plataforma de venda escolhida. Nada é cobrado.

## Abrir

```powershell
python ferramentas/servidor.py
```

Depois abra http://localhost:5190.

## Páginas

| Arquivo | O que é |
|---|---|
| `index.html` | Home "Manifesto" (hero bordô, categorias, seleção, banner Noite Paris, manifesto, Journal) |
| `colecao.html?c=<slug>` | Coleção ou categoria com filtros (tamanho, cor, preço, material). Slugs em `js/dados.js` |
| `produto.html?p=<id>` | Peça: galeria, cor, tamanho, guia de medidas, composição, "Complete o look" |
| `checkout.html` | Contato, entrega com CEP (ViaCEP), Pix em destaque, confirmação simulada |
| `sobre.html` | História, princípios, origem (a definir) e atendimento |
| `journal.html`, `materia.html?m=<id>` | Matérias de estilo |

Sacola, busca, conta e menu do celular são painéis laterais comuns a todas as páginas.

## Onde mexer

- **Visual:** `DESIGN.md` é a fonte de verdade. Tokens em `css/estilo.css` (`:root`).
- **Peças, coleções, matérias, tabela de medidas:** `js/dados.js`. Preço `null` aparece como "R$ 000".
- **Cabeçalho e rodapé:** edite `parciais/` e rode `python ferramentas/monta.py` (copia para todas as
  páginas e atualiza o `?v=` dos CSS/JS).
- **Capturas para revisão:** `python ferramentas/captura.py` (desktop 1440 e celular 390 em `.impeccable/review/`).
- **Fotos provisórias:** lista em `FOTOS.md`.

## Em aberto

Nome e logo, plataforma de venda e pagamento, faixa de preço, local de fabricação, política de trocas,
canais de contato, fotos definitivas. Ver `PRODUCT.md`.
