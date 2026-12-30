// Oswago Hospital - Script: phone menu, question answers (FAQ) and the photo viewer, on every page
// Each part looks for its own markup and does nothing on pages without it. No inline onclick code in the pages.

(function () {
    'use strict';

    // Enter or Space on a role="button" element acts like a click (keyboard users)
    function onActivate(element, handler) {
        element.addEventListener('click', handler);
        element.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                handler(event);
            }
        });
    }

    // ---------- phone menu ----------
    function initMenu() {
        var button = document.getElementById('hamburger');
        var links = document.getElementById('navLinks');
        if (!button || !links) return;

        function setOpen(open) {
            button.classList.toggle('active', open);
            links.classList.toggle('active', open);
            button.setAttribute('aria-expanded', open ? 'true' : 'false');
        }
        button.setAttribute('aria-expanded', 'false');
        button.addEventListener('click', function () { setOpen(!links.classList.contains('active')); });
        links.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () { setOpen(false); });
        });
        document.addEventListener('click', function (event) {
            if (!links.contains(event.target) && !button.contains(event.target)) setOpen(false);
        });
    }

    // ---------- questions: one answer open at a time ----------
    function initFaq() {
        var items = document.querySelectorAll('.faq-item');
        items.forEach(function (item) {
            var question = item.querySelector('.faq-question');
            if (!question) return;
            onActivate(question, function () {
                var opening = !item.classList.contains('active');
                items.forEach(function (other) { setFaq(other, other === item && opening); });
            });
        });
    }
    function setFaq(item, open) {
        item.classList.toggle('active', open);
        var question = item.querySelector('.faq-question');
        var sign = item.querySelector('.faq-icon');
        if (question) question.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (sign) sign.textContent = open ? '\u2212' : '+';
    }

    // ---------- photo viewer (About page gallery) ----------
    function initLightbox() {
        var box = document.getElementById('lightbox');
        var photos = Array.prototype.slice.call(document.querySelectorAll('.gallery-item img'));
        if (!box || photos.length === 0) return;
        var big = document.getElementById('lightbox-image');
        var counter = document.getElementById('image-counter');
        var current = 0;

        function show(index) {
            if (index < 0 || index >= photos.length) {   // past the first or last photo: close
                close();
                return;
            }
            current = index;
            big.src = photos[index].src;
            big.alt = photos[index].alt;
            counter.textContent = (index + 1) + ' of ' + photos.length;
            box.classList.add('active');
            document.body.classList.add('no-scroll');
        }
        function close() {
            box.classList.remove('active');
            document.body.classList.remove('no-scroll');
        }

        photos.forEach(function (photo, index) {
            onActivate(photo.closest('.gallery-item'), function () { show(index); });
        });
        box.querySelector('.close-btn').addEventListener('click', close);
        box.querySelector('.prev-btn').addEventListener('click', function () { show(current - 1); });
        box.querySelector('.next-btn').addEventListener('click', function () { show(current + 1); });
        box.addEventListener('click', function (event) { if (event.target === box) close(); });
        document.addEventListener('keydown', function (event) {
            if (!box.classList.contains('active')) return;
            if (event.key === 'Escape') close();
            else if (event.key === 'ArrowLeft') show(current - 1);
            else if (event.key === 'ArrowRight') show(current + 1);
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        initMenu();
        initFaq();
        initLightbox();
    });
})();
