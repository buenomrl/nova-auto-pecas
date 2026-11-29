// Nova Auto Peças — site institucional.
// Sem dependências. Tudo progressivo (a página funciona sem JS).
// Respeita prefers-reduced-motion e o modo ?flat (screenshots/testes).
(function () {
  var body = document.body;

  var flat = /[?&]flat(=|&|$)/.test(window.location.search);
  if (flat) document.documentElement.classList.add('flat');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches || flat;

  // ── Tema (escuro é o padrão; .light liga o claro) ──
  var themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var light = body.classList.toggle('light');
      try { localStorage.setItem('nap-theme', light ? 'light' : 'dark'); } catch (e) {}
    });
  }

  // ── Nav: fundo ao rolar ──
  var nav = document.getElementById('nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 24); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ── Menu mobile ──
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () { navLinks.classList.toggle('open'); });
    navLinks.addEventListener('click', function (e) {
      if (e.target.closest('a')) navLinks.classList.remove('open');
    });
  }

  // ── Formulário de pedido (contato): monta a mensagem e abre o WhatsApp ──
  var WA = '5519992363722';
  var EMAIL = 'contato@novaautomotiva.com.br';
  var quoteForm = document.getElementById('quoteForm');
  if (quoteForm) {
    var buildMessage = function (bold) {
      var b = bold ? '*' : '';
      var veic = quoteForm.qveic ? quoteForm.qveic.value : '';
      var peca = quoteForm.qpeca ? quoteForm.qpeca.value : '';
      return 'Olá, Nova Auto Peças! Me chamo ' + b + quoteForm.qname.value + b +
        (quoteForm.qwhats.value ? ' (' + quoteForm.qwhats.value + ')' : '') + '.\n' +
        (veic ? 'Veículo: ' + b + veic + b + '\n' : '') +
        (peca ? 'Peça que preciso: ' + b + peca + b + '\n' : '') +
        '\n' + (quoteForm.qmsg.value || 'Gostaria de verificar disponibilidade e preço.');
    };
    quoteForm.addEventListener('submit', function (e) {
      e.preventDefault();
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(buildMessage(true)), '_blank');
    });
    var emailBtn = document.getElementById('emailBtn');
    if (emailBtn) {
      emailBtn.addEventListener('click', function () {
        if (!quoteForm.reportValidity()) return;
        var subject = 'Pedido de peça — ' + quoteForm.qname.value;
        window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) +
          '&body=' + encodeURIComponent(buildMessage(false));
      });
    }
  }

  // ── Reveal em cascata ──
  document.querySelectorAll('.cat-grid, .cards-grid, .steps, .quotes, .fam, .info-cards, .hero__art').forEach(function (group) {
    var i = 0;
    Array.prototype.forEach.call(group.children, function (el) {
      if (el.classList.contains('reveal')) el.style.setProperty('--rd', (i++ * 80) + 'ms');
    });
  });

  var revealed = document.querySelectorAll('.reveal, .gauge');
  if (revealed.length && 'IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.14 });
    revealed.forEach(function (el) { io.observe(el); });
  } else {
    revealed.forEach(function (el) { el.classList.add('visible'); });
  }

  // ── Spotlight nos cards de diferencial ──
  if (!reduced) {
    document.querySelectorAll('.feature-card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  // ── Botão primário magnético ──
  if (!reduced) {
    document.querySelectorAll('.btn--primary, .btn--wa').forEach(function (btn) {
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        var dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        btn.style.transform = 'translate(' + (dx * 6).toFixed(1) + 'px,' + (dy * 4).toFixed(1) + 'px)';
      });
      btn.addEventListener('pointerleave', function () { btn.style.transform = ''; });
    });
  }

  // ── Contadores (faixa de confiança) ──
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window && !reduced) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        cio.unobserve(entry.target);
        var el = entry.target;
        var target = parseFloat(el.getAttribute('data-count'));
        var suffix = el.getAttribute('data-suffix') || '';
        var dur = 1300, start = performance.now();
        var tick = function (now) {
          var p = Math.min((now - start) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          var val = Math.floor(eased * target);
          el.textContent = val.toLocaleString('pt-BR') + suffix;
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = target.toLocaleString('pt-BR') + suffix;
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  // ── Ano no footer ──
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
