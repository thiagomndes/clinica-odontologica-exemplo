/* Sorriso & Vida — Clínica Odontológica (site de exemplo)
   Comportamentos da página: tema claro/escuro, menu mobile,
   animação de entrada dos elementos, pré-seleção do tratamento
   e agendamento via WhatsApp. Sem dependências externas. */

(function () {
  "use strict";

  var WHATS_NUMBER = "5586999990000"; // número fictício do site de exemplo

  /* Tema claro/escuro, com a escolha salva no navegador */
  var themeBtn = document.getElementById("themeBtn");
  var root = document.documentElement;

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem("sorriso-tema", theme); } catch (e) { /* sem armazenamento */ }
    if (themeBtn) {
      themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
      themeBtn.setAttribute("aria-label", theme === "dark" ? "Mudar para modo claro" : "Mudar para modo noturno");
    }
  }

  var savedTheme = null;
  try { savedTheme = localStorage.getItem("sorriso-tema"); } catch (e) { /* sem armazenamento */ }
  if (savedTheme === "dark" || savedTheme === "light") {
    setTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    setTheme("dark");
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  }

  /* Menu mobile */
  var menuBtn = document.getElementById("menuBtn");
  var mainNav = document.getElementById("mainNav");
  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", function () {
      var open = mainNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { mainNav.classList.remove("open"); });
    });
  }

  /* Animação de entrada ao rolar a página */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* Botões "Agendar" dos tratamentos: pré-selecionam o tratamento no formulário */
  var treatmentSelect = document.getElementById("tratamento");
  document.querySelectorAll("[data-tratamento]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (treatmentSelect) {
        treatmentSelect.value = btn.getAttribute("data-tratamento");
      }
      var form = document.getElementById("agendamento");
      if (form) {
        form.scrollIntoView({ behavior: "smooth" });
        var nameInput = document.getElementById("nome");
        if (nameInput) { setTimeout(function () { nameInput.focus(); }, 600); }
      }
    });
  });

  /* Data mínima do agendamento: hoje */
  var dateInput = document.getElementById("data");
  if (dateInput) {
    dateInput.min = new Date().toISOString().split("T")[0];
  }

  /* Formulário de agendamento: monta a mensagem e abre o WhatsApp */
  var form = document.getElementById("formAgendamento");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = document.getElementById("nome").value.trim();
      var treatment = treatmentSelect ? treatmentSelect.value : "";
      var date = dateInput ? dateInput.value : "";
      var time = document.getElementById("hora").value;

      if (!name || !treatment || !date || !time) {
        alert("Preencha nome, tratamento, data e horário para agendar.");
        return;
      }

      var dateParts = date.split("-");
      var dateBr = dateParts[2] + "/" + dateParts[1] + "/" + dateParts[0];

      var message =
        "Olá! Meu nome é " + name +
        " e quero agendar uma consulta na Sorriso & Vida.\n" +
        "Tratamento: " + treatment + "\n" +
        "Data: " + dateBr + "\n" +
        "Horário: " + time;

      window.open("https://wa.me/" + WHATS_NUMBER + "?text=" + encodeURIComponent(message), "_blank");
    });
  }

  /* Ano atual no rodapé */
  var yearEl = document.getElementById("ano");
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }
})();
