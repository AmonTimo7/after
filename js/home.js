/* Home: corpo Boutique + Lookbook (aprovado em 30/11/2026).
   Capítulos com foto fixa, mais desejadas com tamanho direto na foto, compre o look e journal. */
(function () {
  "use strict";
  var AB = window.AB, F = AB.foto, e = AB.esc;
  var CATS = [
    { nome: "Vestidos", slug: "vestidos", foto: "1791630763375-37a84beb8829", foco: "center 25%", frase: "Do cetim que reflete a luz ao crepe que cai reto. Feitos para ser vistos.", alt: "Modelo com vestido midi bordô apoiada em um balcão de madeira" },
    { nome: "Alfaiataria", slug: "alfaiataria", foto: "1624468483080-ca4ccba6e27b", foco: "center 20%", frase: "Blazer, trench e sobretudo: a estrutura que sustenta a atitude.", alt: "Modelo ruiva com blazer preto estruturado" },
    { nome: "Couro e cetim", slug: "couro-e-cetim", foto: "1734794070089-ae5994df3685", foco: "62% 40%", frase: "Os dois materiais que não passam despercebidos. Use juntos, se tiver coragem.", alt: "Modelo de casaco de couro bordô e óculos escuros entre colunas" }
  ];
  var ROMANO = ["I", "II", "III"];
  function pecasDa(slug) { return AB.PRODUTOS.filter(function (p) { return p.categoria === slug || p.colecoes.indexOf(slug) > -1; }); }

  function tamanhos(p) {
    return '<span class="rapido" role="group" aria-label="Escolher tamanho de ' + e(p.nome) + '"><span>Adicionar à sacola</span><span class="rapido-tams">' +
      AB.TAMANHOS.map(function (t) {
        var esg = p.esgotados.indexOf(t) > -1;
        return '<button type="button" data-add="' + p.id + '" data-tam="' + t + '"' + (esg ? ' disabled aria-label="' + t + ', esgotado"' : "") + ">" + t + "</button>";
      }).join("") + "</span></span>";
  }

  /* 1 · capítulos */
  var cap = document.querySelector("[data-h-cap]");
  if (cap) {
    cap.innerHTML = '<div class="h-cap-foto" aria-hidden="true">' +
      CATS.map(function (c, i) { return '<img class="' + (i ? "" : "ativa") + '" src="' + F(c.foto, 1400) + '" srcset="' + AB.srcset(c.foto, [800, 1400, 2000]) + '" sizes="50vw" alt="" loading="lazy" style="object-position:' + c.foco + '">'; }).join("") +
      '<span class="h-cap-leg" data-h-leg>Capítulo I · Vestidos</span></div><div class="h-cap-textos">' +
      CATS.map(function (c, i) {
        var tres = pecasDa(c.slug).slice(0, 3);
        return '<article class="h-capitulo" data-h-i="' + i + '" aria-labelledby="cap-' + i + '">' +
          '<span class="h-cap-mobfoto mm-foto"><img src="' + F(c.foto, 900) + '" alt="' + e(c.alt) + '" loading="lazy" style="object-position:' + c.foco + '"></span>' +
          "<small>Capítulo " + ROMANO[i] + '</small><h2 id="cap-' + i + '">' + c.nome + "</h2><p>" + c.frase + "</p>" +
          '<div class="h-cap-pecas">' + tres.map(function (p) {
            return '<a href="produto.html?p=' + p.id + '"><span class="mm-foto"><img src="' + F(p.fotos[0], 400) + '" alt="' + e(p.alt[0]) + '" loading="lazy" style="object-position:' + p.foco[0] + '"></span><b>' + e(p.nome) + "</b><small>" + AB.dinheiro(p.preco) + "</small></a>";
          }).join("") + "</div>" +
          '<a class="btn btn-secundario" href="colecao.html?c=' + c.slug + '">Ver ' + c.nome.toLowerCase() + "</a></article>";
      }).join("") + "</div>";
    var fotos = cap.querySelectorAll(".h-cap-foto img"), leg = cap.querySelector("[data-h-leg]");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (!en.isIntersecting) return;
          var i = +en.target.getAttribute("data-h-i");
          fotos.forEach(function (f, k) { f.classList.toggle("ativa", k === i); });
          leg.textContent = "Capítulo " + ROMANO[i] + " · " + CATS[i].nome;
        });
      }, { rootMargin: "-45% 0px -45% 0px" });
      cap.querySelectorAll("[data-h-i]").forEach(function (c) { io.observe(c); });
    }
  }

  /* 2 · mais desejadas */
  var mais = document.querySelector("[data-h-mais]");
  if (mais) {
    mais.innerHTML = ["vestido-cetim-vinho", "blazer-oversized-areia", "saia-couro-mini", "sobretudo-preto"].map(AB.produto).map(function (p, i) {
      return '<div class="h-desejada revelar"><span class="h-num" aria-hidden="true">0' + (i + 1) + '</span><div><span class="h-desejada-foto"><a class="mm-foto h-desejada-img" href="produto.html?p=' + p.id + '" tabindex="-1" aria-hidden="true"><img src="' + F(p.fotos[0], 700) + '" srcset="' + AB.srcset(p.fotos[0], [400, 700, 1000]) + '" sizes="(max-width: 900px) 80vw, 22vw" alt="" loading="lazy" style="object-position:' + p.foco[0] + '"></a>' + tamanhos(p) + '</span><a class="h-desejada-nome" href="produto.html?p=' + p.id + '">' + e(p.nome) + "</a><small>" + AB.dinheiro(p.preco) + "</small></div></div>";
    }).join("");
  }

  /* 4 · compre o look */
  var look = document.querySelector("[data-h-look]");
  if (look) {
    var itens = ["sobretudo-preto", "vestido-preto-alcas"].map(AB.produto);
    var pontos = [[34, 46], [52, 62]];
    var MAIS = '<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M6 1v10M1 6h10"/></svg>';
    look.innerHTML = '<div class="container h-look-grade"><div class="h-look-foto mm-foto"><img src="' + F("1790802222952-eb7e610de0d1", 1400) + '" srcset="' + AB.srcset("1790802222952-eb7e610de0d1", [700, 1200, 1700]) + '" sizes="(max-width: 900px) 100vw, 55vw" alt="Modelo com sobretudo preto e vestido slip caminhando na rua" loading="lazy" style="object-position:center 30%">' +
      pontos.map(function (pt, i) { return '<button class="h-ponto" type="button" data-h-ponto="' + i + '" style="left:' + pt[0] + "%;top:" + pt[1] + '%" aria-label="Destacar ' + e(itens[i].nome) + '">' + MAIS + "</button>"; }).join("") +
      '</div><div class="h-look-lista"><p class="rotulo">Look 07 · Noite Paris</p><h2 id="look-titulo">Compre o <em>look</em></h2>' +
      itens.map(function (p, i) {
        return '<div class="h-look-item" data-h-item="' + i + '"><a class="mm-foto" href="produto.html?p=' + p.id + '" tabindex="-1" aria-hidden="true"><img src="' + F(p.fotos[0], 240) + '" alt="" loading="lazy" style="object-position:' + p.foco[0] + '"></a><div><a href="produto.html?p=' + p.id + '"><b>' + e(p.nome) + "</b></a><small>" + p.material + " · " + AB.dinheiro(p.preco) + '</small><span class="h-look-tams" role="group" aria-label="Tamanho de ' + e(p.nome) + '">' +
          AB.TAMANHOS.map(function (t) { var esg = p.esgotados.indexOf(t) > -1; return '<button type="button" data-add="' + p.id + '" data-tam="' + t + '"' + (esg ? " disabled" : "") + ">" + t + "</button>"; }).join("") + "</span></div></div>";
      }).join("") +
      '<p class="nota">Escolha o tamanho de cada peça para pôr na sacola. Grátis acima de R$ 399.</p></div></div>';
    function marcar(i) {
      look.querySelectorAll("[data-h-ponto]").forEach(function (p) { p.classList.toggle("ativo", p.getAttribute("data-h-ponto") === String(i)); });
      look.querySelectorAll("[data-h-item]").forEach(function (p) { p.classList.toggle("ativo", p.getAttribute("data-h-item") === String(i)); });
    }
    look.addEventListener("mouseover", function (ev) {
      var a = ev.target.closest("[data-h-ponto],[data-h-item]"); if (!a) return;
      marcar(a.getAttribute("data-h-ponto") || a.getAttribute("data-h-item"));
    });
    look.addEventListener("click", function (ev) {
      var p = ev.target.closest("[data-h-ponto]"); if (!p) return;
      var i = p.getAttribute("data-h-ponto"); marcar(i);
      var alvo = look.querySelector('[data-h-item="' + i + '"] button:not([disabled])'); if (alvo) alvo.focus();
    });
  }

  /* tamanho direto na foto: vai para a sacola */
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-add]"); if (!b || b.disabled) return;
    var p = AB.produto(b.getAttribute("data-add"));
    AB.sacola.adicionar(p.id, p.cores[0], b.getAttribute("data-tam"));
    AB.abrir("sacola", b);
  });

  /* 6 · journal: três matérias por vez, setas, contador e fio de progresso */
  var jor = document.querySelector("[data-h-jor]");
  if (jor) {
    var mats = AB.MATERIAS;
    jor.innerHTML = mats.map(function (m, i) {
      return '<a class="h-jor-card" href="materia.html?m=' + m.id + '">' +
        '<span class="mm-foto h-jor-foto"><img src="' + F(m.foto, 900) + '" srcset="' + AB.srcset(m.foto, [500, 900, 1300]) + '" sizes="(max-width: 900px) 82vw, 30vw" alt="' + e(m.alt) + '" loading="lazy" style="object-position:' + m.foco + '">' +
        '<i class="h-jor-num" aria-hidden="true">' + String(i + 1).padStart(2, "0") + '</i><span class="h-jor-secao">' + m.secao + "</span></span>" +
        '<div class="h-jor-texto"><h3>' + e(m.titulo) + "</h3><p>" + e(m.linhaFina) + '</p><span class="h-jor-ler">Ler matéria <svg class="icone" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg><small>' + m.leitura + "</small></span></div></a>";
    }).join("");
    var janela = jor, cont = document.querySelector("[data-h-jor-cont]"), fio = document.querySelector("[data-h-jor-fio]");
    var ant = document.querySelector("[data-h-jor-ant]"), prox = document.querySelector("[data-h-jor-prox]");
    var cards = jor.querySelectorAll(".h-jor-card");
    function passo() { return cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : janela.clientWidth; }
    function atualizar() {
      var max = janela.scrollWidth - janela.clientWidth;
      var p = max > 0 ? janela.scrollLeft / max : 0;
      var visiveis = Math.max(1, Math.round(janela.clientWidth / passo()));
      var primeiro = Math.round(janela.scrollLeft / passo());
      cont.textContent = String(Math.min(cards.length, primeiro + 1)).padStart(2, "0") + " / " + String(cards.length).padStart(2, "0");
      var parte = Math.min(1, visiveis / cards.length);
      fio.style.width = (parte * 100) + "%";
      fio.style.transform = "translateX(" + (p * (1 - parte) / parte * 100) + "%)";
      ant.disabled = janela.scrollLeft < 4;
      prox.disabled = janela.scrollLeft > max - 4;
    }
    var calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    ant.addEventListener("click", function () { janela.scrollBy({ left: -passo(), behavior: calmo ? "auto" : "smooth" }); });
    prox.addEventListener("click", function () { janela.scrollBy({ left: passo(), behavior: calmo ? "auto" : "smooth" }); });
    janela.addEventListener("scroll", function () { requestAnimationFrame(atualizar); }, { passive: true });
    window.addEventListener("resize", atualizar);
    atualizar();
  }
})();
