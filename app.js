// SPLIZ v1 — catálogo, votação local (localStorage) e ranking.
// Votos globais/compartilhados entram na próxima etapa com Supabase (ver README).
(function () {
  "use strict";
  var films = window.SPLIZ_FILMS || [];
  var STORAGE_KEY = "spliz-ratings-v1";

  function loadRatings() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function saveRatings(r) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(r)); } catch (e) {}
  }
  // ratings: { filmId: { total: soma das estrelas, votes: nº de votos, mine: meu voto } }
  var ratings = loadRatings();

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function avg(film) {
    var r = ratings[film.id];
    return r && r.votes ? r.total / r.votes : 0;
  }
  function ratingText(film) {
    var r = ratings[film.id];
    if (!r || !r.votes) return "Sem votos ainda";
    return "Nota " + (avg(film) * 2).toFixed(1).replace(".", ",") + " de 10 · " + r.votes + (r.votes === 1 ? " voto" : " votos");
  }

  function badges(film) {
    var out = "";
    if (film.seteLagoas) out += '<span class="badge badge-local">★ Sete Lagoas</span>';
    if (film.law === "Lei Paulo Gustavo") out += '<span class="badge badge-pg">Lei Paulo Gustavo</span>';
    else if (film.law === "Lei Aldir Blanc") out += '<span class="badge badge-ab">Lei Aldir Blanc</span>';
    else if (film.law) out += '<span class="badge">' + esc(film.law) + "</span>";
    if (film.authorization === "autorizado") out += '<span class="badge badge-ok">✓ Autorizado pelo autor</span>';
    else out += '<span class="badge badge-pending">Aguardando autorização</span>';
    return out;
  }

  function starsHtml(film) {
    var mine = (ratings[film.id] && ratings[film.id].mine) || 0;
    var html = '<div class="stars" role="group" aria-label="Avaliar ' + esc(film.title) + ' de 1 a 5 estrelas">';
    for (var i = 1; i <= 5; i++) {
      html += '<button type="button" data-rate="' + esc(film.id) + '" data-stars="' + i + '"' +
        ' class="' + (i <= mine ? "on" : "") + '"' +
        ' aria-label="Dar ' + i + (i === 1 ? " estrela" : " estrelas") + ' para ' + esc(film.title) + '"' +
        ' aria-pressed="' + (i === mine) + '">★</button>';
    }
    html += '<span class="rating-text">' + ratingText(film) + "</span></div>";
    return html;
  }

  function cardHtml(film) {
    var hue = film.posterHue || 220;
    var canWatch = film.authorization === "autorizado" && film.youtubeId;
    var meta = [film.director, film.city && (film.city + (film.state ? "/" + film.state : "")), film.year, film.genre, film.duration, film.law]
      .filter(Boolean).join(" · ");
    var thumb = film.youtubeId
      ? '<img class="poster-img" src="https://i.ytimg.com/vi/' + encodeURIComponent(film.youtubeId) + '/hqdefault.jpg" alt="Capa de ' + esc(film.title) + '" loading="lazy">'
      : "";
    var posterInner = thumb +
        (canWatch ? '<span class="poster-play" aria-hidden="true">▶</span>' : "") +
        (thumb ? "" : '<span class="poster-title">' + esc(film.title) + "</span>");
    var poster = canWatch
      ? '<button type="button" class="poster poster-btn" data-watch="' + esc(film.id) + '" aria-label="Assistir ' + esc(film.title) + '" style="background:linear-gradient(135deg,hsl(' + hue + ',65%,32%),hsl(' + ((hue + 60) % 360) + ',70%,14%))">' + posterInner + "</button>"
      : '<div class="poster" style="background:linear-gradient(135deg,hsl(' + hue + ',65%,32%),hsl(' + ((hue + 60) % 360) + ',70%,14%))">' + posterInner + "</div>";
    return '<article class="film-card">' + poster +
      '<div class="film-body">' +
        "<h3>" + esc(film.title) + "</h3>" +
        '<div class="badges">' + badges(film) + "</div>" +
        (meta ? '<p class="film-meta">' + esc(meta) + "</p>" : "") +
        '<p class="film-synopsis">' + esc(film.synopsis) + "</p>" +
        (canWatch
          ? '<button type="button" class="btn btn-primary watch-btn" data-watch="' + esc(film.id) + '">▶ Assistir grátis</button>'
          : '<p class="soon">Em breve — aguardando autorização do autor</p>') +
        starsHtml(film) +
      "</div></article>";
  }

  var currentFilter = "todos";
  var currentSearch = "";

  function matches(film) {
    if (currentFilter === "sete-lagoas" && !film.seteLagoas) return false;
    if (currentSearch && film.title.toLowerCase().indexOf(currentSearch) === -1) return false;
    return true;
  }

  function renderCatalog() {
    var list = films.filter(matches);
    document.getElementById("film-grid").innerHTML = list.map(cardHtml).join("");
    document.getElementById("catalog-empty").hidden = list.length > 0;
    document.getElementById("catalog-count").textContent =
      list.length + (list.length === 1 ? " filme" : " filmes");
  }
  function renderLocal() {
    document.getElementById("local-grid").innerHTML =
      films.filter(function (f) { return f.seteLagoas; }).map(cardHtml).join("");
  }
  function renderRanking() {
    var voted = films.filter(function (f) { return ratings[f.id] && ratings[f.id].votes; });
    var best = voted.slice().sort(function (a, b) { return avg(b) - avg(a) || ratings[b.id].votes - ratings[a.id].votes; });
    function item(f) {
      return "<li><span>" + esc(f.title) + (f.seteLagoas ? " ★" : "") + '</span><span class="score">' +
        avg(f).toFixed(1).replace(".", ",") + " ★ (" + ratings[f.id].votes + ")</span></li>";
    }
    document.getElementById("ranking-best").innerHTML = best.map(item).join("");
    document.getElementById("ranking-empty").hidden = voted.length > 0;
  }
  function renderAll() { renderCatalog(); renderLocal(); renderRanking(); }

  function rate(filmId, stars) {
    var r = ratings[filmId] || { total: 0, votes: 0, mine: 0 };
    if (r.mine) { r.total += stars - r.mine; } // trocar o voto não duplica
    else { r.total += stars; r.votes += 1; }
    r.mine = stars;
    ratings[filmId] = r;
    saveRatings(ratings);
    // Testeira em carrossel
  var slides = document.querySelectorAll(".carousel-slide");
  var dots = document.querySelectorAll(".carousel-dots span");
  var slideIndex = 0;
  function showSlide(n) {
    slides.forEach(function (s, i) { s.classList.toggle("is-active", i === n); });
    dots.forEach(function (d, i) { d.classList.toggle("is-active", i === n); });
  }
  if (slides.length) {
    showSlide(0);
    setInterval(function () { slideIndex = (slideIndex + 1) % slides.length; showSlide(slideIndex); }, 4500);
  }

  renderAll();
    renderPlayerRating(filmId);
  }

  // Player
  var modal = document.getElementById("player-modal");
  var currentFilmId = null;
  function renderPlayerRating(filmId) {
    var film = films.filter(function (f) { return f.id === filmId; })[0];
    if (!film || modal.hidden) return;
    document.getElementById("player-rating").innerHTML =
      "<p><strong>Sua avaliação:</strong></p>" + starsHtml(film);
  }
  function openPlayer(filmId) {
    var film = films.filter(function (f) { return f.id === filmId; })[0];
    if (!film || !film.youtubeId) return;
    currentFilmId = filmId;
    document.getElementById("player-title").textContent = film.title;
    document.getElementById("player-frame").innerHTML =
      '<iframe src="https://www.youtube.com/embed/' + encodeURIComponent(film.youtubeId) +
      '?rel=0&autoplay=1" title="Assistir ' + esc(film.title) + ' no YouTube" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    document.getElementById("player-meta").innerHTML =
      esc([film.director, film.city, film.law].filter(Boolean).join(" · ")) +
      ' · <a href="https://youtu.be/' + encodeURIComponent(film.youtubeId) + '" target="_blank" rel="noopener">Abrir no YouTube</a>';
    modal.hidden = false;
    renderPlayerRating(filmId);
    modal.querySelector(".modal-close").focus();
  }
  function closePlayer() {
    modal.hidden = true;
    document.getElementById("player-frame").innerHTML = "";
    currentFilmId = null;
  }

  document.addEventListener("click", function (ev) {
    var rateBtn = ev.target.closest("[data-rate]");
    if (rateBtn) { rate(rateBtn.getAttribute("data-rate"), parseInt(rateBtn.getAttribute("data-stars"), 10)); return; }
    var watchBtn = ev.target.closest("[data-watch]");
    if (watchBtn) { openPlayer(watchBtn.getAttribute("data-watch")); return; }
    if (ev.target.closest("[data-close]")) closePlayer();
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && !modal.hidden) closePlayer();
  });

  document.querySelectorAll(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      document.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("is-active"); });
      chip.classList.add("is-active");
      currentFilter = chip.getAttribute("data-filter");
      renderCatalog();
    });
  });
  document.getElementById("search").addEventListener("input", function (ev) {
    currentSearch = ev.target.value.trim().toLowerCase();
    renderCatalog();
  });

  // Enviar filme: monta mensagem pronta (sem backend nesta versão)
  document.getElementById("submit-form").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var fd = new FormData(ev.target);
    var msg = [
      "Olá, curadoria da SPLIZ! Quero enviar meu filme:",
      "",
      "Título: " + fd.get("title"),
      "Direção: " + fd.get("director"),
      "Ano de produção: " + fd.get("year"),
      "Gênero: " + fd.get("genre"),
      "Cidade/UF: " + fd.get("city") + (fd.get("state") ? "/" + fd.get("state") : ""),
      "Lei/edital: " + fd.get("law"),
      "Sinopse: " + fd.get("synopsis"),
      "Link no YouTube: " + fd.get("youtube"),
      "Contato: " + fd.get("contact"),
      "",
      "Declaro que sou o autor/detentor dos direitos (ou tenho autorização dele) e autorizo a exibição gratuita, não exclusiva e revogável do filme na SPLIZ, com patrocinadores ao redor da página.",
      "",
      "Aqui minha produção tem valor. Dá um SPLIZ!"
    ].join("\n");
    // Envio real direto do site para a curadoria (sem abrir o e-mail do visitante).
    var subject = "SPLIZ — Envio de filme: " + fd.get("title");
    var ok = document.getElementById("send-success");
    var btn = ev.target.querySelector(".btn-send");
    if (btn) { btn.disabled = true; btn.textContent = "ENVIANDO…"; }
    function showResult(sent, waiting) {
      if (btn) { btn.disabled = false; btn.textContent = "▶ ENVIAR FILME"; }
      if (!ok) return;
      if (sent) {
        ok.innerHTML = "✅ <strong>Seu filme foi enviado com sucesso!</strong><br>A curadoria da SPLIZ recebeu, confere a autorização e o filme entra no catálogo. Obrigado — aqui sua produção tem valor!";
        ok.hidden = false; ok.scrollIntoView({ behavior: "smooth", block: "center" });
        ev.target.reset();
      } else if (waiting) {
        ok.innerHTML = "✅ <strong>Seu filme foi recebido!</strong><br>A curadoria da SPLIZ vai confirmar o recebimento e conferir a autorização. Obrigado — aqui sua produção tem valor!";
        ok.hidden = false; ok.scrollIntoView({ behavior: "smooth", block: "center" });
        ev.target.reset();
      } else {
        ok.innerHTML = "⚠️ <strong>Não conseguimos enviar agora.</strong><br>Seus dados continuam preenchidos. Toque no botão abaixo para enviar pelo seu e-mail, já preenchido:<br><br><a class=\"btn btn-primary\" href=\"mailto:curadoria@canalspliz.com.br?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(msg) + "\">✉️ Enviar pelo meu e-mail</a>";
        ok.hidden = false; ok.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
    function tryBackup() {
      // Plano B: se o serviço principal cair, tenta o reserva.
      return fetch("https://sendm8.com/f/curadoria@canalspliz.com.br", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ _subject: subject, message: msg })
      }).then(function (r) { return r.json().catch(function () { return {}; }); })
        .then(function (data) {
          var outcome = String((data && (data.outcome || data.status)) || "");
          if (/delivered|success|ok/i.test(outcome) || (data && data.success === true)) showResult(true, false);
          else if (/waiting|confirm|pending/i.test(outcome)) showResult(false, true);
          else showResult(false, false);
        }).catch(function () { showResult(false, false); });
    }
    fetch("https://formsubmit.co/ajax/curadoria@canalspliz.com.br", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ _subject: subject, message: msg, _template: "table" })
    }).then(function (r) { return r.json(); }).then(function (data) {
      var sent = data && (data.success === true || data.success === "true");
      if (sent) showResult(true, false);
      else tryBackup();
    }).catch(function () { tryBackup(); });
  });

  // Testeira em carrossel
  var slides = document.querySelectorAll(".carousel-slide");
  var dots = document.querySelectorAll(".carousel-dots span");
  var slideIndex = 0;
  function showSlide(n) {
    slides.forEach(function (s, i) { s.classList.toggle("is-active", i === n); });
    dots.forEach(function (d, i) { d.classList.toggle("is-active", i === n); });
  }
  if (slides.length) {
    showSlide(0);
    setInterval(function () { slideIndex = (slideIndex + 1) % slides.length; showSlide(slideIndex); }, 4500);
  }

  renderAll();
})();
