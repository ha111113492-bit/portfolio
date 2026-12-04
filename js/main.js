/* Portfolio — Nguyễn Văn Quân */
(function () {
    'use strict';

    var root = document.documentElement;

    /* 1. Chế độ sáng / tối ------------------------------- */
    var themeBtn = document.getElementById('theme-toggle');
    var saved = null;
    try { saved = localStorage.getItem('theme'); } catch (e) {}

    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(saved || (prefersDark ? 'dark' : 'light'));

    function applyTheme(theme) {
        root.setAttribute('data-theme', theme);
        if (themeBtn) {
            themeBtn.textContent = theme === 'dark' ? '☀' : '☾';
            themeBtn.setAttribute('aria-label',
                theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối');
        }
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', function () {
            var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            try { localStorage.setItem('theme', next); } catch (e) {}
        });
    }

    /* 2. Menu trên điện thoại ---------------------------- */
    var navBtn = document.getElementById('nav-toggle');
    var nav = document.getElementById('site-nav');

    if (navBtn && nav) {
        navBtn.addEventListener('click', function () {
            var open = nav.classList.toggle('open');
            navBtn.setAttribute('aria-expanded', open);
        });
        nav.addEventListener('click', function (e) {
            if (e.target.tagName === 'A') {
                nav.classList.remove('open');
                navBtn.setAttribute('aria-expanded', 'false');
            }
        });
    }

    /* 3. Đánh dấu mục menu đang xem ---------------------- */
    var links = document.querySelectorAll('.site-nav a');
    var sections = document.querySelectorAll('main section[id]');

    if ('IntersectionObserver' in window) {
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                links.forEach(function (a) {
                    a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
                });
            });
        }, { rootMargin: '-40% 0px -55% 0px' });
        sections.forEach(function (s) { spy.observe(s); });

        /* 4. Hiệu ứng xuất hiện khi cuộn ------------------ */
        var reveal = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    reveal.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        document.querySelectorAll('.reveal').forEach(function (el) { reveal.observe(el); });
    } else {
        document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
    }

    /* 5. Năm hiện tại ở footer --------------------------- */
    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
})();
