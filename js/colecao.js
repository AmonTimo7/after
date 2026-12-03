/* Página de coleção: título, abas, filtros finos e grade. */
(function () {
  "use strict";
  var AB = window.AB;
  var slug = AB.param("c");
  if (!AB.COLECOES[slug]) slug = "todas";
  var col = AB.COLECOES[slug];

  document.title = col.nome + " — AFTER";
  document.getElementById("colecao-titulo").innerHTML = col.titulo;
  document.getElementById("colecao-texto").textContent = col.texto;
  document.getElementById("trilha-atual").textContent = col.nome;
  document.getElementById("abas").innerHTML = AB.ABAS.map(function (s) {
    return '<a href="colecao.html?c=' + s + '"' + (s === slug ? ' aria-current="page"' : "") + ">" + AB.COLECOES[s].nome + "</a>";
  }).join("");
  var abaAtual = document.querySelector('#abas [aria-current]');
  if (abaAtual && abaAtual.scrollIntoView) abaAtual.parentNode.scrollLeft = abaAtual.offsetLeft - 24;

  var base = AB.PRODUTOS.filter(function (p) {
    if (slug === "todas") return true;
    if (slug === "novidades") return p.novo;
    return p.categoria === slug || p.colecoes.indexOf(slug) > -1;
  });

  /* opções de filtro só com o que existe nesta coleção */
  var cores = [], mats = [];
  base.forEach(function (p) {
    p.cores.forEach(function (c) { if (cores.indexOf(c) < 0) cores.push(c); });
    if (mats.indexOf(p.material) < 0) mats.push(p.material);
  });
  var estado = { tam: [], cor: [], mat: [] };
  var rotulos = {
    tam: function (v) { return "Tamanho " + v; },
    cor: function (v) { return AB.CORES[v].nome; },
    mat: function (v) { return v; }
  };

  function opcao(grupo, valor, texto, extra) {
    return '<label class="opcao"><input type="checkbox" name="' + grupo + '" value="' + AB.esc(valor) + '">' + (extra || "") + AB.esc(texto) + "</label>";
  }
  document.querySelector('[data-opcoes="tam"]').innerHTML = AB.TAMANHOS.map(function (t) { return opcao("tam", t, t); }).join("");
  document.querySelector('[data-opcoes="cor"]').innerHTML = cores.map(function (c) {
    return opcao("cor", c, AB.CORES[c].nome, '<span class="cor" style="background:' + AB.CORES[c].hex + '"></span>');
  }).join("");
  document.querySelector('[data-opcoes="mat"]').innerHTML = mats.sort().map(function (m) { return opcao("mat", m, m); }).join("");

  var grade = document.getElementById("grade");
  function filtrar() {
    var lista = base.filter(function (p) {
      if (estado.tam.length && !estado.tam.some(function (t) { return p.esgotados.indexOf(t) < 0; })) return false;
      if (estado.cor.length && !estado.cor.some(function (c) { return p.cores.indexOf(c) > -1; })) return false;
      if (estado.mat.length && estado.mat.indexOf(p.material) < 0) return false;
      return true;
    });
    var algum = estado.tam.length + estado.cor.length + estado.mat.length > 0;
    document.getElementById("contagem").textContent = lista.length + (lista.length === 1 ? " peça" : " peças");
    document.getElementById("limpar").hidden = !algum;
    ["tam", "cor", "mat"].forEach(function (g) {
      document.querySelector('[data-filtro="' + g + '"]').classList.toggle("ativo", estado[g].length > 0);
    });
    var chips = [];
    ["tam", "cor", "mat"].forEach(function (g) {
      estado[g].forEach(function (v) {
        chips.push('<button type="button" class="chip" data-tira="' + g + '" data-valor="' + AB.esc(v) + '" aria-label="Tirar filtro ' + AB.esc(rotulos[g](v)) + '">' + AB.esc(rotulos[g](v)) + ' ' + AB.icones.fechar.replace('class="icone"', 'class="icone" style="width:12px;height:12px"') + "</button>");
      });
    });
    document.getElementById("filtros-ativos").innerHTML = chips.join("");

    if (!lista.length) {
      grade.innerHTML = '<div class="sem-resultado" style="grid-column:1/-1"><h2>Nenhuma peça com essa <em>combinação</em>.</h2><p>Tire um dos filtros ou veja a coleção inteira.</p><button class="btn btn-secundario" type="button" data-limpar>Limpar filtros</button></div>';
      return;
    }
    grade.innerHTML = lista.map(function (p, i) {
      return AB.card(p, { destaque: !algum && lista.length >= 6 && i === 3, eager: i < 3 });
    }).join("");
    AB.revelar(grade);
  }

  document.getElementById("filtros").addEventListener("change", function (e) {
    var i = e.target;
    if (!estado[i.name]) return;
    if (i.checked) estado[i.name].push(i.value);
    else estado[i.name] = estado[i.name].filter(function (v) { return v !== i.value; });
    filtrar();
  });
  function limpar() {
    estado = { tam: [], cor: [], mat: [] };
    document.querySelectorAll("#filtros input[type=checkbox]").forEach(function (i) { i.checked = false; });
    filtrar();
  }
  document.getElementById("limpar").addEventListener("click", limpar);
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-limpar]")) { limpar(); return; }
    var chip = e.target.closest("[data-tira]");
    if (chip) {
      var g = chip.dataset.tira, v = chip.dataset.valor;
      estado[g] = estado[g].filter(function (x) { return x !== v; });
      var inp = document.querySelector('#filtros input[name="' + g + '"][value="' + v + '"]');
      if (inp) inp.checked = false;
      filtrar();
    }
  });

  /* menus <details>: um aberto por vez, fecha no clique fora e no Esc */
  var menus = document.querySelectorAll(".filtro");
  menus.forEach(function (m) {
    m.addEventListener("toggle", function () {
      if (m.open) menus.forEach(function (o) { if (o !== m) o.open = false; });
    });
  });
  document.addEventListener("click", function (e) {
    menus.forEach(function (m) { if (m.open && !m.contains(e.target)) m.open = false; });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    menus.forEach(function (m) { if (m.open) { m.open = false; m.querySelector("summary").focus(); } });
  });

  filtrar();
  AB.iniciar();
})();
