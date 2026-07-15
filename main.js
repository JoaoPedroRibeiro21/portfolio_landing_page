(function () {
    'use strict';

    // Ano no footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Sombra/borda no header ao rolar
    var header = document.querySelector('.header');
    window.addEventListener('scroll', function () {
        header.classList.toggle('scrolled', window.scrollY > 20);
    });

    // Menu mobile
    var toggle = document.querySelector('.nav__toggle');
    var list = document.querySelector('.nav__list');
    toggle.addEventListener('click', function () {
        var open = list.classList.toggle('open');
        toggle.classList.toggle('active', open);
        toggle.setAttribute('aria-expanded', open);
    });
    list.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            list.classList.remove('open');
            toggle.classList.remove('active');
            toggle.setAttribute('aria-expanded', 'false');
        });
    });

    // Reveal on scroll
    var revealEls = document.querySelectorAll('.section, .hero__content, .hero__visual');
    revealEls.forEach(function (el) { el.classList.add('reveal'); });

    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealEls.forEach(function (el) { io.observe(el); });
    } else {
        revealEls.forEach(function (el) { el.classList.add('visible'); });
    }

    // Smooth scroll com offset do header fixo
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var id = this.getAttribute('href');
            if (id.length <= 1) return;
            var target = document.querySelector(id);
            if (!target) return;
            e.preventDefault();
            var top = target.getBoundingClientRect().top + window.scrollY - 70;
            window.scrollTo({ top: top, behavior: 'smooth' });
        });
    });
})();