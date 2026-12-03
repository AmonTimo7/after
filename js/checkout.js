/* Checkout simulado: contato, entrega com CEP (ViaCEP), Pix em destaque. Nada é cobrado. */
(function () {
  "use strict";
  var AB = window.AB;
  var e = AB.esc;
  var area = document.getElementById("checkout-area");
  var form = document.getElementById("checkout");
  var cepOk = false;

  function vazio() {
    area.innerHTML = '<div class="sem-resultado" style="padding:var(--s7) 0"><h1 style="font-size:clamp(52px,8vw,120px);line-height:.92">Nada para <em>finalizar</em> ainda.</h1><p>Sua sacola está vazia. As peças novas estão esperando.</p><a class="btn btn-primario" href="colecao.html?c=novidades">Ver novidades</a></div>';
  }

  function resumo() {
    var itens = AB.sacola.ler();
    if (!itens.length) { vazio(); return false; }
    document.getElementById("resumo-itens").innerHTML = itens.map(function (i) {
      var p = AB.produto(i.id); if (!p) return "";
      return '<div class="resumo-item"><img src="' + AB.foto(p.fotos[0], 160) + '" alt="" style="object-position:' + p.foco[0] + '"><span>' + e(p.nome) + "<small>" + AB.CORES[i.cor].nome + " · " + i.tam + " · " + i.qtd + (i.qtd > 1 ? " peças" : " peça") + '</small></span><span class="num">' + AB.dinheiro(p.preco) + "</span></div>";
    }).join("");
    var sub = AB.sacola.subtotal();
    document.getElementById("r-sub").textContent = AB.dinheiro(sub);
    document.getElementById("r-total").textContent = AB.dinheiro(sub);
    return true;
  }
  if (!resumo()) { AB.iniciar(); return; }
  document.addEventListener("sacola", resumo);

  /* máscaras */
  var cep = document.getElementById("cep"), tel = document.getElementById("tel");
  cep.addEventListener("input", function () {
    var d = cep.value.replace(/\D/g, "").slice(0, 8);
    cep.value = d.length > 5 ? d.slice(0, 5) + "-" + d.slice(5) : d;
    if (d.length === 8) buscarCep();
  });
  tel.addEventListener("input", function () {
    var d = tel.value.replace(/\D/g, "").slice(0, 11);
    var s = d;
    if (d.length > 2) s = "(" + d.slice(0, 2) + ") " + d.slice(2);
    if (d.length > 7) s = "(" + d.slice(0, 2) + ") " + d.slice(2, d.length - 4) + "-" + d.slice(d.length - 4);
    tel.value = s;
  });

  function erro(id, msg) {
    var campo = document.getElementById(id), alvo = document.getElementById(id + "-erro");
    if (msg) { campo.setAttribute("aria-invalid", "true"); campo.setAttribute("aria-describedby", id + "-erro"); }
    else { campo.removeAttribute("aria-invalid"); }
    if (alvo) alvo.textContent = msg || "";
  }

  function mostrarFretes(local) {
    var f = document.getElementById("fretes");
    f.hidden = false;
    f.innerHTML =
      '<label class="opcao-cartao"><input type="radio" name="frete" value="padrao" checked><span><strong>Entrega padrão</strong><small>Para ' + e(local) + ". Prazo a definir com a transportadora.</small></span><span class=\"valor num\">A definir</span></label>" +
      '<label class="opcao-cartao"><input type="radio" name="frete" value="expressa"><span><strong>Entrega expressa</strong><small>Para ' + e(local) + ". Prazo a definir com a transportadora.</small></span><span class=\"valor num\">A definir</span></label>" +
      '<p class="nota">Pedidos acima de R$ 399 têm frete grátis.</p>';
    document.getElementById("r-frete").textContent = "A definir";
  }

  var ultimoCep = "";
  function buscarCep() {
    var d = cep.value.replace(/\D/g, "");
    if (d.length !== 8) { erro("cep", "O CEP tem 8 números."); cepOk = false; return; }
    if (d === ultimoCep) return;
    ultimoCep = d;
    erro("cep", "");
    document.getElementById("cep-erro").textContent = "Procurando o endereço…";
    fetch("https://viacep.com.br/ws/" + d + "/json/")
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j.erro) throw new Error("cep");
        document.getElementById("rua").value = j.logradouro || "";
        document.getElementById("bairro").value = j.bairro || "";
        document.getElementById("cidade").value = j.localidade + " / " + j.uf;
        document.getElementById("cep-erro").textContent = "";
        ["rua", "cidade"].forEach(function (c) { erro(c, ""); });
        cepOk = true;
        mostrarFretes(j.localidade + "/" + j.uf);
        (j.logradouro ? document.getElementById("numero") : document.getElementById("rua")).focus();
      })
      .catch(function (err) {
        cepOk = true;
        if (err && err.message === "cep") {
          erro("cep", "Não achamos esse CEP. Confira os números ou preencha o endereço à mão.");
          cepOk = false;
        } else {
          document.getElementById("cep-erro").textContent = "Sem conexão para buscar o endereço. Preencha à mão.";
          mostrarFretes("o seu CEP");
        }
      });
  }
  document.getElementById("calcular").addEventListener("click", function () { ultimoCep = ""; buscarCep(); });

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var problemas = [];
    var v = function (id) { return document.getElementById(id).value.trim(); };
    function checa(id, ok, msg) { erro(id, ok ? "" : msg); if (!ok) problemas.push(id); }
    checa("email", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("email")), v("email") ? "Confira o e-mail: falta algo antes ou depois do @." : "Escreva seu e-mail para receber a confirmação.");
    checa("tel", v("tel").replace(/\D/g, "").length >= 10, "Celular com DDD, para avisarmos da entrega.");
    checa("cep", v("cep").replace(/\D/g, "").length === 8, "O CEP tem 8 números.");
    checa("nome", v("nome").length >= 3, "Escreva o nome de quem vai receber.");
    checa("rua", v("rua").length >= 2, "Escreva a rua.");
    checa("numero", v("numero").length >= 1, "Escreva o número, ou S/N.");
    checa("cidade", v("cidade").length >= 2, "Escreva a cidade.");
    if (problemas.length) {
      document.getElementById(problemas[0]).focus();
      AB.aviso(problemas.length === 1 ? "Falta 1 campo para fechar o pedido." : "Faltam " + problemas.length + " campos para fechar o pedido.");
      return;
    }
    confirmar(form.querySelector('input[name="pag"]:checked').value, v("nome").split(" ")[0], v("email"));
  });

  function confirmar(pag, nome, email) {
    AB.sacola.gravar([]);
    var corpo = pag === "pix"
      ? '<div class="pix-caixa"><p class="rotulo">Pague com Pix</p><div class="pix-qr">O QR Code do Pix aparece aqui quando a plataforma de pagamento estiver ligada.</div>' +
        '<div class="pix-codigo"><label class="sr-only" for="pix-copia">Código Pix copia e cola</label><input id="pix-copia" readonly value="Código Pix de demonstração"><button class="link" type="button" id="copiar">Copiar</button></div>' +
        '<p class="nota">Abra o app do seu banco, escolha Pix e cole o código. A confirmação chega no seu e-mail.</p></div>'
      : '<div class="pix-caixa"><p class="rotulo">Cartão de crédito</p><p>Aqui você seguiria para a página do provedor de pagamento para digitar o cartão.</p><p><span class="nota-prototipo">Provedor de pagamento a definir</span></p></div>';
    area.innerHTML = '<section class="confirmacao"><div style="display:grid;gap:var(--s4);align-content:start"><h1>Pedido <em>recebido,</em> ' + e(nome) + '.</h1><p style="max-width:440px">Enviamos o resumo para <strong style="font-weight:500">' + e(email) + '</strong>. Agora é só pagar — e escolher onde vai usar primeiro.</p><p class="aviso-prototipo">Pedido de demonstração: nenhum e-mail foi enviado e nada foi cobrado.</p><a class="link" href="index.html">Voltar ao início</a></div>' + corpo + "</section>";
    var copiar = document.getElementById("copiar");
    if (copiar) copiar.addEventListener("click", function () {
      var c = document.getElementById("pix-copia");
      (navigator.clipboard ? navigator.clipboard.writeText(c.value) : Promise.reject()).then(function () { AB.aviso("Código copiado."); }, function () { c.select(); AB.aviso("Selecione e copie o código."); });
    });
    window.scrollTo(0, 0);
    area.querySelector("h1").setAttribute("tabindex", "-1");
    area.querySelector("h1").focus();
  }

  AB.iniciar();
})();
