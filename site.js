/* ============================================================
   ERP SYS Consultoria - comportamentos do site
   Carregado por todas as paginas, no fim do body.
   ============================================================ */
(function () {
  "use strict";

  var root = document.documentElement;

  /* ---- tema: a escolha do visitante vence a do sistema ---- */
  var salvo = null;
  try { salvo = localStorage.getItem("erpsys-theme"); } catch (e) {}
  if (salvo === "dark" || salvo === "light") { root.setAttribute("data-theme", salvo); }

  function estaEscuro() {
    var attr = root.getAttribute("data-theme");
    if (attr) { return attr === "dark"; }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  var btnTema = document.getElementById("btn-tema");
  if (btnTema) {
    btnTema.addEventListener("click", function () {
      var novo = estaEscuro() ? "light" : "dark";
      root.setAttribute("data-theme", novo);
      try { localStorage.setItem("erpsys-theme", novo); } catch (e) {}
    });
  }

  /* ---- menu no celular ---- */
  var btnMenu = document.getElementById("btn-menu");
  var painel = document.getElementById("menu-painel");
  if (btnMenu && painel) {
    btnMenu.addEventListener("click", function () {
      var aberto = painel.getAttribute("data-open") === "true";
      painel.setAttribute("data-open", aberto ? "false" : "true");
      btnMenu.setAttribute("aria-expanded", aberto ? "false" : "true");
    });
  }

  /* ---- revelacao na rolagem ---- */
  var quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var blocos = document.querySelectorAll(".reveal");
  if (quieto || !("IntersectionObserver" in window)) {
    Array.prototype.forEach.call(blocos, function (el) { el.classList.add("is-in"); });
  } else {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("is-in");
          obs.unobserve(entrada.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    Array.prototype.forEach.call(blocos, function (el) { obs.observe(el); });
  }

  /* ---- glossario: cada cartao abre a janela correspondente ---- */
  var abridores = document.querySelectorAll("[data-abre]");
  Array.prototype.forEach.call(abridores, function (botao) {
    botao.addEventListener("click", function () {
      var janela = document.getElementById(botao.getAttribute("data-abre"));
      if (!janela) { return; }
      if (typeof janela.showModal === "function") {
        janela.showModal();
      } else {
        janela.setAttribute("open", "");  /* navegador antigo: abre sem sobreposicao */
      }
    });
  });

  var janelas = document.querySelectorAll("dialog.modal");
  Array.prototype.forEach.call(janelas, function (janela) {
    /* clique fora do conteudo fecha */
    janela.addEventListener("click", function (ev) {
      if (ev.target === janela) { janela.close(); }
    });
    var fechar = janela.querySelectorAll("[data-fecha]");
    Array.prototype.forEach.call(fechar, function (botao) {
      botao.addEventListener("click", function () {
        if (typeof janela.close === "function") { janela.close(); }
        else { janela.removeAttribute("open"); }
      });
    });
  });

  /* ---- formulario sem servidor: monta a mensagem e abre o WhatsApp ---- */
  var form = document.getElementById("form-contato");
  var aviso = document.getElementById("form-aviso");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var campoNome = document.getElementById("f-nome");
      var nome = campoNome.value.trim();
      if (!nome) {
        if (aviso) { aviso.textContent = "Informe o seu nome para eu saber com quem estou falando."; }
        campoNome.focus();
        return;
      }
      var linhas = ["Ola, vim pelo site da ERP SYS.", "", "Nome: " + nome];
      var campo = function (id) {
        var el = document.getElementById(id);
        return el ? el.value.trim() : "";
      };
      var empresa = campo("f-empresa");
      var fone = campo("f-fone");
      var msg = campo("f-msg");
      var modulo = document.getElementById("f-modulo");
      if (empresa) { linhas.push("Empresa: " + empresa); }
      if (fone) { linhas.push("Telefone: " + fone); }
      if (modulo) { linhas.push("Modulo: " + modulo.value); }
      if (msg) { linhas.push("", "Situacao: " + msg); }

      window.open("https://wa.me/5511953378420?text=" + encodeURIComponent(linhas.join("\n")), "_blank", "noopener");
      if (aviso) {
        aviso.textContent = "Abrindo o WhatsApp com a sua mensagem. Se nada acontecer, chame no (11) 95337-8420.";
      }
    });
  }
})();
