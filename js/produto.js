/* Página de produto: galeria, cor, tamanho, guia de medidas, ficha e "Complete o look". */
(function () {
  "use strict";
  var AB = window.AB;
  var p = AB.produto(AB.param("p")) || AB.PRODUTOS[0];
  var e = AB.esc;

  document.title = p.nome + " — AFTER";
  var colPrincipal = p.colecoes.filter(function (c) { return c === "outono-milao" || c === "noite-paris"; })[0] || p.colecoes[0];

  document.getElementById("trilha").innerHTML =
    '<a href="index.html">Início</a><span aria-hidden="true">/</span>' +
    '<a href="colecao.html?c=' + p.categoria + '">' + AB.COLECOES[p.categoria].nome + '</a><span aria-hidden="true">/</span>' +
    '<span aria-current="page">' + e(p.nome) + "</span>";

  var galeria = p.fotos.map(function (id, i) {
    return '<figure><img src="' + AB.foto(id, 1100) + '" srcset="' + AB.srcset(id, [600, 900, 1300, 1700]) + '" sizes="(max-width: 900px) 88vw, 55vw" alt="' + e(p.alt[i]) + '"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + ' style="object-position:' + p.foco[i] + '"><figcaption>' + (i ? "Ambiente" : "Frente") + "</figcaption></figure>";
  }).join("");

  var cores = p.cores.map(function (c, i) {
    return '<label class="amostra" title="' + AB.CORES[c].nome + '"><input type="radio" name="cor" value="' + c + '"' + (i ? "" : " checked") + ' aria-label="' + AB.CORES[c].nome + '"><i style="background:' + AB.CORES[c].hex + '"></i></label>';
  }).join("");

  var tamanhos = AB.TAMANHOS.map(function (t) {
    var esg = p.esgotados.indexOf(t) > -1;
    return '<label class="tamanho"><input type="radio" name="tam" value="' + t + '"' + (esg ? " disabled" : "") + ' aria-label="' + t + (esg ? ", esgotado" : "") + '"><span>' + t + "</span></label>";
  }).join("");

  document.getElementById("produto").innerHTML =
    '<div class="galeria" aria-label="Fotos da peça">' + galeria + "</div>" +
    '<form class="produto-info" id="form-produto" novalidate>' +
      "<div>" +
        (p.novo ? '<span class="selo-novo">Novo</span>' : "") +
        '<h1 style="margin-top:var(--s1)">' + e(p.nome) + "</h1>" +
        '<p class="preco num">' + AB.dinheiro(p.preco) + "</p>" +
      "</div>" +
      '<a class="colecao-link" href="colecao.html?c=' + colPrincipal + '">Coleção ' + AB.COLECOES[colPrincipal].nome + "</a>" +
      '<p class="descricao">' + e(p.descricao) + "</p>" +
      '<fieldset class="escolha"><legend class="rotulo">Cor <span id="cor-nome">' + AB.CORES[p.cores[0]].nome + "</span></legend>" +
        '<div class="amostras">' + cores + "</div></fieldset>" +
      '<fieldset class="escolha" aria-describedby="aviso-tam"><legend class="rotulo">Tamanho <button type="button" class="link-guia" data-abre="guia">Guia de medidas</button></legend>' +
        '<div class="tamanhos">' + tamanhos + "</div>" +
        '<p class="aviso-campo" id="aviso-tam" role="alert"></p>' +
        (p.esgotados.length ? '<p class="nota">Esgotado: ' + p.esgotados.join(", ") + ".</p>" : "") +
      "</fieldset>" +
      '<div class="acoes-produto">' +
        '<button class="btn btn-primario btn-compra btn-largo" type="submit"><svg class=\"icone\" viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"M4 7h12l-1 11H5L4 7z\"/><path d=\"M7 7V5a3 3 0 0 1 6 0v2\"/></svg>Adicionar à sacola</button>' +
        '<ul class="garantias"><li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 6h11v10H2zM13 9h4l3 3v4h-7"/><circle cx="6" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/></svg><span>Envio para todo o Brasil<small>Prazo pelo CEP no fechamento</small></span></li><li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8L3 12z"/><circle cx="7.5" cy="8.5" r="1.4"/></svg><span>Frete grátis acima de R$ 399</span></li><li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2L5 13h6l-1 9 8-11h-6l1-9z"/></svg><span>Pix com aprovação na hora</span></li><li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9a8 8 0 0 1 14-3l2 2M20 4v4h-4M20 15a8 8 0 0 1-14 3l-2-2M4 20v-4h4"/></svg><span>Devolução em até 7 dias<small>Garantia do CDC, art. 49</small></span></li></ul>' +
      "</div>" +
      '<div class="detalhes">' +
        '<details open><summary>Composição <svg class="icone mais" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1v10M1 6h10"/></svg></summary><div class="corpo"><p>' + e(p.composicao) + '</p><p class="aviso-prototipo">Ficha ilustrativa do protótipo.</p></div></details>' +
        '<details><summary>Cuidados <svg class="icone mais" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1v10M1 6h10"/></svg></summary><div class="corpo"><ul>' + p.cuidados.map(function (c) { return "<li>" + e(c) + "</li>"; }).join("") + "</ul></div></details>" +
        '<details><summary>Envio e trocas <svg class="icone mais" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1v10M1 6h10"/></svg></summary><div class="corpo"><p>Envio para todo o Brasil, com prazo e valor calculados pelo CEP no fechamento. Compras online podem ser devolvidas em até 7 dias após o recebimento (Código de Defesa do Consumidor, art. 49).</p><p class="aviso-prototipo">Política de trocas da marca a definir.</p></div></details>' +
      "</div>" +
    "</form>";

  document.getElementById("medidas").innerHTML = AB.MEDIDAS.map(function (l) {
    return '<tr><th scope="row">' + l[0] + "</th><td>" + l.slice(1).join("</td><td>") + "</td></tr>";
  }).join("");

  var form = document.getElementById("form-produto");
  var aviso = document.getElementById("aviso-tam");
  form.addEventListener("change", function (ev) {
    if (ev.target.name === "cor") document.getElementById("cor-nome").textContent = AB.CORES[ev.target.value].nome;
    if (ev.target.name === "tam") aviso.textContent = "";
  });
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var tam = form.querySelector('input[name="tam"]:checked');
    if (!tam) {
      aviso.textContent = "Escolha um tamanho para continuar.";
      var primeiro = form.querySelector('input[name="tam"]:not(:disabled)');
      primeiro && primeiro.focus();
      return;
    }
    var cor = form.querySelector('input[name="cor"]:checked').value;
    AB.sacola.adicionar(p.id, cor, tam.value);
    AB.abrir("sacola", form.querySelector("[type=submit]"));
  });

  /* Complete o look: mesma coleção primeiro, depois o resto */
  var look = AB.PRODUTOS.filter(function (o) {
    return o.id !== p.id && o.categoria !== p.categoria && o.colecoes.some(function (c) { return p.colecoes.indexOf(c) > -1; });
  });
  AB.PRODUTOS.forEach(function (o) { if (look.length < 3 && o.id !== p.id && look.indexOf(o) < 0) look.push(o); });
  document.getElementById("look").innerHTML = look.slice(0, 3).map(function (o) { return AB.card(o); }).join("");

  AB.iniciar();
})();
