/* AFTER — comportamento comum a todas as páginas. */
(function () {
  "use strict";
  var AB = window.AB;
  var CHAVE = "vp-sacola";

  /* ---------- utilidades ---------- */
  AB.esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  AB.dinheiro = function (v) {
    if (v == null) return "R$ 000";
    return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  };
  AB.param = function (nome) { return new URLSearchParams(location.search).get(nome); };

  var icones = {
    fechar: '<svg class="icone" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16"/></svg>',
    menos: '<svg class="icone" viewBox="0 0 20 20" aria-hidden="true" style="width:14px;height:14px"><path d="M4 10h12"/></svg>',
    mais: '<svg class="icone" viewBox="0 0 20 20" aria-hidden="true" style="width:14px;height:14px"><path d="M4 10h12M10 4v12"/></svg>'
  };
  AB.icones = icones;

  /* ---------- card de produto (§6) ---------- */
  AB.card = function (p, op) {
    op = op || {};
    var larg = op.destaque ? [600, 900, 1300] : [400, 600, 800];
    var tam = op.destaque ? "(max-width: 900px) 100vw, 66vw" : "(max-width: 900px) 50vw, 25vw";
    var cores = p.cores.map(function (c) {
      return '<span class="cor" style="background:' + AB.CORES[c].hex + '" title="' + AB.CORES[c].nome + '"></span>';
    }).join("");
    return '<a class="card' + (op.destaque ? " card--destaque" : "") + ' revelar" href="produto.html?p=' + p.id + '">' +
      '<div class="card-foto">' +
        '<img src="' + AB.foto(p.fotos[0], larg[1]) + '" srcset="' + AB.srcset(p.fotos[0], larg) + '" sizes="' + tam + '" alt="' + AB.esc(p.alt[0]) + '" loading="' + (op.eager ? "eager" : "lazy") + '" decoding="async" style="object-position:' + p.foco[0] + '">' +
        '<img src="' + AB.foto(p.fotos[1], larg[1]) + '" srcset="' + AB.srcset(p.fotos[1], larg) + '" sizes="' + tam + '" alt="" loading="lazy" decoding="async" style="object-position:' + p.foco[1] + '">' +
      '</div>' +
      '<div class="card-info">' +
        (p.novo ? '<span class="selo-novo">Novo</span>' : '<span class="selo-vazio" aria-hidden="true"></span>') +
        '<div class="card-topo"><span class="card-nome">' + AB.esc(p.nome) + '</span><span class="card-ver" aria-hidden="true">Ver</span></div>' +
        '<span class="card-preco num">' + AB.dinheiro(p.preco) + '</span>' +
        '<span class="cores" aria-label="Cores: ' + p.cores.map(function (c) { return AB.CORES[c].nome; }).join(", ") + '">' + cores + '</span>' +
      '</div></a>';
  };

  /* ---------- sacola (localStorage) ---------- */
  AB.sacola = {
    ler: function () {
      try { var s = JSON.parse(localStorage.getItem(CHAVE)); return Array.isArray(s) ? s : []; } catch (e) { return []; }
    },
    gravar: function (itens) {
      try { localStorage.setItem(CHAVE, JSON.stringify(itens)); } catch (e) {}
      AB.sacola.desenhar();
      document.dispatchEvent(new CustomEvent("sacola"));
    },
    adicionar: function (id, cor, tam) {
      var itens = AB.sacola.ler();
      var achou = itens.filter(function (i) { return i.id === id && i.cor === cor && i.tam === tam; })[0];
      if (achou) achou.qtd = Math.min(achou.qtd + 1, 9); else itens.push({ id: id, cor: cor, tam: tam, qtd: 1 });
      AB.sacola.gravar(itens);
      var p = AB.produto(id);
      if (p && AB.aviso) AB.aviso(p.nome + " · " + tam + " na sacola.");
    },
    mudar: function (idx, delta) {
      var itens = AB.sacola.ler();
      if (!itens[idx]) return;
      itens[idx].qtd += delta;
      if (itens[idx].qtd < 1) itens.splice(idx, 1);
      else itens[idx].qtd = Math.min(itens[idx].qtd, 9);
      AB.sacola.gravar(itens);
    },
    remover: function (idx) {
      var itens = AB.sacola.ler(); itens.splice(idx, 1); AB.sacola.gravar(itens);
    },
    quantidade: function () {
      return AB.sacola.ler().reduce(function (t, i) { return t + i.qtd; }, 0);
    },
    subtotal: function () {
      var itens = AB.sacola.ler(), algumSemPreco = false, t = 0;
      itens.forEach(function (i) { var p = AB.produto(i.id); if (!p || p.preco == null) algumSemPreco = true; else t += p.preco * i.qtd; });
      return algumSemPreco ? null : t;
    },
    desenhar: function () {
      var n = AB.sacola.quantidade();
      document.querySelectorAll("[data-contador]").forEach(function (el) { el.textContent = n; el.classList.toggle("tem", n > 0); });
      document.querySelectorAll("[data-abre='sacola']").forEach(function (b) {
        b.setAttribute("aria-label", "Sacola, " + n + (n === 1 ? " peça" : " peças"));
      });
      var lista = document.getElementById("sacola-lista");
      var pe = document.getElementById("sacola-pe");
      if (!lista) return;
      var itens = AB.sacola.ler();
      if (!itens.length) {
        lista.innerHTML = '<div class="vazio"><h3>Sua sacola está <em>vazia</em>.</h3><p>Por enquanto. Comece pelas peças que acabaram de chegar.</p><a class="btn btn-secundario" href="colecao.html?c=novidades">Ver novidades</a></div>';
        pe.hidden = true;
        return;
      }
      pe.hidden = false;
      lista.innerHTML = itens.map(function (i, idx) {
        var p = AB.produto(i.id); if (!p) return "";
        return '<div class="sacola-item">' +
          '<a href="produto.html?p=' + p.id + '"><img src="' + AB.foto(p.fotos[0], 200) + '" alt="' + AB.esc(p.alt[0]) + '" loading="lazy" style="object-position:' + p.foco[0] + '"></a>' +
          '<div><a class="sacola-item-nome" href="produto.html?p=' + p.id + '">' + AB.esc(p.nome) + '</a>' +
          '<div class="sacola-item-meta">' + AB.CORES[i.cor].nome + ' · Tamanho ' + i.tam + '</div>' +
          '<div class="sacola-item-meta num">' + AB.dinheiro(p.preco) + '</div>' +
          '<div class="sacola-item-linha"><div class="qtd" role="group" aria-label="Quantidade de ' + AB.esc(p.nome) + '">' +
            '<button type="button" data-qtd="-1" data-idx="' + idx + '" aria-label="Diminuir">' + icones.menos + '</button>' +
            '<span class="num" aria-live="polite">' + i.qtd + '</span>' +
            '<button type="button" data-qtd="1" data-idx="' + idx + '" aria-label="Aumentar">' + icones.mais + '</button></div>' +
          '<button type="button" class="remover" data-remover="' + idx + '">Remover</button></div></div></div>';
      }).join("");
      document.getElementById("sacola-total").textContent = AB.dinheiro(AB.sacola.subtotal());
    }
  };

  document.addEventListener("click", function (e) {
    var q = e.target.closest("[data-qtd]");
    if (q) { AB.sacola.mudar(+q.dataset.idx, +q.dataset.qtd); return; }
    var r = e.target.closest("[data-remover]");
    if (r) { AB.sacola.remover(+r.dataset.remover); AB.aviso("Peça removida da sacola."); }
  });

  /* ---------- painéis laterais ---------- */
  var painelAberto = null, quemAbriu = null;
  AB.abrir = function (nome, gatilho) {
    var p = document.querySelector('[data-painel="' + nome + '"]');
    if (!p) return;
    if (painelAberto) AB.fechar(true);
    quemAbriu = gatilho || document.activeElement;
    p.setAttribute("data-aberto", "");
    p.removeAttribute("aria-hidden");
    p.inert = false;
    document.documentElement.style.overflow = "hidden";
    painelAberto = p;
    document.querySelectorAll('[data-abre="' + nome + '"]').forEach(function (b) { b.setAttribute("aria-expanded", "true"); });
    var alvo = p.querySelector("[data-foco]") || p.querySelector(".painel-fechar");
    setTimeout(function () { alvo && alvo.focus(); }, 60);
    if (nome === "busca") AB.buscar("");
  };
  AB.fechar = function (semFoco) {
    if (!painelAberto) return;
    var nome = painelAberto.getAttribute("data-painel");
    painelAberto.removeAttribute("data-aberto");
    painelAberto.setAttribute("aria-hidden", "true");
    painelAberto.inert = true;
    document.documentElement.style.overflow = "";
    document.querySelectorAll('[data-abre="' + nome + '"]').forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
    painelAberto = null;
    if (!semFoco && quemAbriu && quemAbriu.focus) quemAbriu.focus();
  };
  document.querySelectorAll("[data-painel]").forEach(function (p) { p.inert = true; p.setAttribute("aria-hidden", "true"); });
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-abre]");
    if (a) { e.preventDefault(); AB.abrir(a.getAttribute("data-abre"), a); return; }
    if (e.target.closest("[data-fecha]")) { e.preventDefault(); AB.fechar(); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && painelAberto) { AB.fechar(); return; }
    if (e.key === "Tab" && painelAberto) {
      var f = painelAberto.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])');
      f = Array.prototype.filter.call(f, function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var prim = f[0], ult = f[f.length - 1];
      if (e.shiftKey && document.activeElement === prim) { e.preventDefault(); ult.focus(); }
      else if (!e.shiftKey && document.activeElement === ult) { e.preventDefault(); prim.focus(); }
    }
  });

  /* ---------- busca ---------- */
  function normal(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  AB.buscar = function (termo) {
    var caixa = document.getElementById("busca-resultados");
    var info = document.getElementById("busca-info");
    if (!caixa) return;
    var t = normal(termo.trim());
    var achados = AB.PRODUTOS.filter(function (p) {
      if (!t) return p.novo;
      var alvo = normal([p.nome, p.material, p.categoria, p.colecoes.join(" "), p.cores.map(function (c) { return AB.CORES[c].nome; }).join(" ")].join(" "));
      return t.split(/\s+/).every(function (pedaco) { return alvo.indexOf(pedaco) > -1; });
    });
    info.textContent = !t ? "Acabou de chegar" : achados.length ? achados.length + (achados.length === 1 ? " peça encontrada" : " peças encontradas") : "Nada com “" + termo.trim() + "”. Tente cetim, blazer ou bordô.";
    caixa.innerHTML = achados.slice(0, 8).map(function (p) { return AB.card(p); }).join("");
    caixa.querySelectorAll(".revelar").forEach(function (el) { el.classList.add("visivel"); });
  };
  var campoBusca = document.getElementById("busca-campo");
  if (campoBusca) campoBusca.addEventListener("input", function () { AB.buscar(campoBusca.value); });
  var formBusca = document.getElementById("busca-form");
  if (formBusca) formBusca.addEventListener("submit", function (e) { e.preventDefault(); });

  /* ---------- aviso (toast) ---------- */
  var toastTimer;
  AB.aviso = function (msg) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.setAttribute("data-visivel", "");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.removeAttribute("data-visivel"); }, 2800);
  };

  /* ---------- cabeçalho: linha ao rolar, link atual ---------- */
  var cab = document.querySelector(".cabecalho");
  function rolou() { cab && cab.classList.toggle("rolou", window.scrollY > 8); }
  window.addEventListener("scroll", rolou, { passive: true });
  rolou();

  var aqui = location.pathname.split("/").pop() || "index.html";
  var c = AB.param("c");
  document.querySelectorAll(".menu-principal a, .menu-movel a").forEach(function (a) {
    var h = a.getAttribute("href");
    var pag = h.split("?")[0];
    var hc = (h.split("c=")[1] || "");
    if (pag === aqui && (!hc || hc === c || (hc === "todas" && c && ["outono-milao", "noite-paris", "vestidos", "alfaiataria", "couro-e-cetim", "todas"].indexOf(c) > -1))) a.setAttribute("aria-current", "page");
    if (aqui === "materia.html" && pag === "journal.html") a.setAttribute("aria-current", "page");
  });

  /* ---------- navbar: fio que segue o mouse + vitrine suspensa ---------- */
  (function () {
    var menu = document.querySelector(".menu-principal");
    if (!menu || !cab) return;
    var traco = menu.querySelector(".menu-traco");
    var gatilho = menu.querySelector("[data-vitrine]");
    var vitrine = document.getElementById("vitrine");
    var timer;
    function mover(el) {
      if (!traco) return;
      if (!el) { traco.style.opacity = "0"; return; }
      traco.style.opacity = "1";
      traco.style.width = el.offsetWidth + "px";
      traco.style.transform = "translateX(" + el.offsetLeft + "px)";
    }
    function repouso() { mover(menu.querySelector('a[aria-current="page"]')); }
    function abrir(sim) {
      clearTimeout(timer);
      cab.classList.toggle("vitrine-aberta", sim);
      if (gatilho) gatilho.setAttribute("aria-expanded", String(sim));
    }
    function entrou(e) {
      var a = e.target.closest("a"); if (!a) return;
      mover(a); abrir(a.hasAttribute("data-vitrine"));
    }
    menu.addEventListener("mouseover", entrou);
    menu.addEventListener("focusin", entrou);
    cab.addEventListener("mouseleave", function () {
      timer = setTimeout(function () { abrir(false); repouso(); }, 180);
    });
    if (vitrine) {
      vitrine.addEventListener("mouseenter", function () { clearTimeout(timer); });
      cab.addEventListener("focusout", function (e) { if (!cab.contains(e.relatedTarget)) { abrir(false); repouso(); } });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && cab.classList.contains("vitrine-aberta")) { abrir(false); if (gatilho) gatilho.focus(); }
    });
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(repouso);
    window.addEventListener("resize", repouso);
    repouso();
  })();

  /* ---------- hero da home: campanha em tela cheia ---------- */
  (function () {
    var raiz = document.querySelector("[data-campanha]");
    if (!raiz) return;
    var slides = raiz.querySelectorAll(".slide");
    var marcas = raiz.querySelectorAll(".marca-slide");
    var pausa = raiz.querySelector("[data-pausa]");
    var calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var DUR = 7000, atual = 0, inicio = performance.now(), parado = calmo, guardado = 0, porMouse = false, visivel = true;
    if (calmo) pausa.textContent = "Tocar";
    function ir(i) {
      slides[atual].classList.remove("ativa"); slides[atual].setAttribute("aria-hidden", "true");
      slides[atual].querySelectorAll("a").forEach(function (a) { a.tabIndex = -1; });
      marcas[atual].removeAttribute("aria-current"); marcas[atual].style.setProperty("--prog", 0);
      atual = (i + slides.length) % slides.length;
      slides[atual].classList.add("ativa"); slides[atual].removeAttribute("aria-hidden");
      slides[atual].querySelectorAll("a").forEach(function (a) { a.removeAttribute("tabindex"); });
      marcas[atual].setAttribute("aria-current", "true");
      inicio = performance.now(); guardado = 0;
    }
    function quadro(t) {
      if (!parado && visivel) {
        var p = (t - inicio) / DUR;
        marcas[atual].style.setProperty("--prog", Math.min(1, p).toFixed(3));
        if (p >= 1) ir(atual + 1);
      }
      requestAnimationFrame(quadro);
    }
    requestAnimationFrame(quadro);
    function congelar() { guardado = performance.now() - inicio; }
    function seguir() { inicio = performance.now() - guardado; }
    marcas.forEach(function (m, i) { m.addEventListener("click", function () { ir(i); if (parado) { guardado = 0; } }); });
    pausa.addEventListener("click", function () {
      parado = !parado; porMouse = false;
      if (parado) congelar(); else seguir();
      pausa.textContent = parado ? "Tocar" : "Pausar";
    });
    raiz.addEventListener("mouseenter", function () { if (!parado) { congelar(); parado = true; porMouse = true; } });
    raiz.addEventListener("mouseleave", function () { if (porMouse) { porMouse = false; parado = false; seguir(); } });
    raiz.addEventListener("focusin", function () { if (!parado) { congelar(); parado = true; porMouse = true; } });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting && visivel) { congelar(); visivel = false; }
          else if (e.isIntersecting && !visivel) { visivel = true; seguir(); }
        });
      }).observe(raiz);
    }
  })();

  /* ---------- grades de produtos declaradas no HTML ---------- */
  document.querySelectorAll("[data-produtos]").forEach(function (g) {
    g.innerHTML = g.getAttribute("data-produtos").split(",").map(function (id) {
      var p = AB.produto(id.trim()); return p ? AB.card(p) : "";
    }).join("");
  });

  /* ---------- newsletter ---------- */
  document.querySelectorAll("[data-newsletter]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var campo = f.querySelector("input"), msg = f.parentNode.querySelector(".campo-msg");
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(campo.value.trim());
      if (!ok) {
        msg.setAttribute("data-erro", ""); campo.setAttribute("aria-invalid", "true");
        msg.textContent = campo.value.trim() ? "Confira o e-mail: falta algo antes ou depois do @." : "Escreva seu e-mail para receber o Journal.";
        campo.focus();
        return;
      }
      msg.removeAttribute("data-erro"); campo.removeAttribute("aria-invalid");
      msg.textContent = "Pronto. O próximo Journal chega primeiro para você. (Protótipo: nada foi enviado.)";
      campo.value = "";
    });
  });

  /* ---------- entrada suave (§9) ---------- */
  AB.revelar = function (raiz) {
    var els = (raiz || document).querySelectorAll(".revelar:not(.visivel)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("visivel"); }); return; }
    var io = AB._io || (AB._io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visivel"); AB._io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" }));
    els.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("visivel");
      else io.observe(el);
    });
  };

  AB.iniciar = function () {
    AB.sacola.desenhar();
    document.documentElement.classList.add("js");
    AB.revelar();
  };
})();
