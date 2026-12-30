// Oswago Hospital - Forms: checks and sends the Contact and Appointment forms by EmailJS
// One set of rules for both forms (checked when a field is left, and again on Send). The emails are sent by EmailJS
// (outside service) straight from the visitor's browser: the keys below are PUBLIC keys, made to be in a web page.
// In the EmailJS dashboard, allow only the website's address so nobody else can use them.
// A hidden "website" box catches spam robots: people never see it, robots fill it, and then nothing is sent.
// The field names (firstName, lastName, email, phone, date, time, gender, age, notes, message) and "service" are the
// names the two EmailJS email templates use: do not rename them without changing the templates.
// tests/run-all.js loads this file in Node to test the rules (the bottom lines export them).

(function () {
    'use strict';

    var EMAILJS = {
        publicKey: '5k-vupWL2KM9y4WA0',
        serviceId: 'service_mhv0dou',
        templates: { contactForm: 'template_fxgd4sk', appointmentForm: 'template_lv74pmn' }
    };
    var MAX_AGE = 120;

    var TEXT = {
        required: 'Please fill in this field.',
        choose: 'Please choose one.',
        email: 'Please type an email address like name@example.com.',
        phone: 'Please type a Tanzanian mobile number, for example 0750 825 721.',
        date: 'Please choose a date that has not passed.',
        age: 'Please type an age from 0 to ' + MAX_AGE + '.',
        fixFields: 'Please correct the fields marked in red.',
        sending: 'Sending...',
        failed: 'Could not send. Please try again or call us on +255 750 825 721.',
        unavailable: 'Sending is not available right now. Please call us on +255 750 825 721.',
        contactSent: 'Thank you. Your message has been sent. We will reply soon.'
    };

    // ---------- the rules (no page needed, so the tests can use them) ----------

    // Tanzanian mobile number: 07xx / 06xx (10 digits) or 2557xx / 2556xx (12 digits); spaces, dashes and + are ignored
    function isTzMobile(value) {
        var digits = String(value).replace(/\D/g, '');
        return /^0[67]\d{8}$/.test(digits) || /^255[67]\d{8}$/.test(digits);
    }
    function isEmail(value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value).trim());
    }
    // "date" value (2026-12-24): today or later, by the visitor's own calendar
    function isTodayOrLater(value, now) {
        var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value));
        if (!match) return false;
        var today = now || new Date();
        var chosen = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
        return chosen >= new Date(today.getFullYear(), today.getMonth(), today.getDate());
    }
    function isAge(value) {
        var text = String(value).trim();
        return /^\d+$/.test(text) && Number(text) <= MAX_AGE;
    }

    // The problem with one field, or '' when it is fine
    function fieldProblem(field, now) {
        var value = field.value.trim();
        if (value === '') return field.required ? TEXT.required : '';
        if (field.type === 'email' && !isEmail(value)) return TEXT.email;
        if (field.type === 'tel' && !isTzMobile(value)) return TEXT.phone;
        if (field.type === 'date' && !isTodayOrLater(value, now)) return TEXT.date;
        if (field.name === 'age' && !isAge(value)) return TEXT.age;
        return '';
    }

    // ---------- the page ----------

    function showProblem(field, problem) {
        var holder = field.closest('.form-group') || field.parentElement;
        var note = holder.querySelector('.error-message');
        field.classList.toggle('error', problem !== '');
        field.setAttribute('aria-invalid', problem !== '' ? 'true' : 'false');
        if (problem === '') {
            if (note) note.remove();
            return;
        }
        if (!note) {
            note = document.createElement('div');
            note.className = 'error-message';
            note.setAttribute('role', 'alert');
            holder.appendChild(note);
        }
        note.textContent = problem;
    }

    function setFormMessage(form, text) {
        var box = form.querySelector('.form-error-message');
        if (!text) {
            if (box) box.remove();
            return;
        }
        if (!box) {
            box = document.createElement('div');
            box.className = 'form-error-message';
            box.setAttribute('role', 'alert');
            form.prepend(box);
        }
        box.textContent = text;
        box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    // radio groups (gender): one must be chosen when the group is required
    function radioProblem(form, name) {
        var first = form.querySelector('input[type="radio"][name="' + name + '"]');
        if (!first || !first.required) return '';
        return form.querySelector('input[name="' + name + '"]:checked') ? '' : TEXT.choose;
    }

    function checkAll(form) {
        var allFine = true;
        var radiosSeen = {};
        form.querySelectorAll('input, select, textarea').forEach(function (field) {
            if (field.name === 'website') return;
            var problem;
            if (field.type === 'radio') {
                if (radiosSeen[field.name]) return;
                radiosSeen[field.name] = true;
                problem = radioProblem(form, field.name);
                showProblem(field.closest('.gender-options') ? field.closest('.gender-options') : field, problem);
            } else {
                problem = fieldProblem(field);
                showProblem(field, problem);
            }
            if (problem) allFine = false;
        });
        return allFine;
    }

    function values(form) {
        var data = {};
        form.querySelectorAll('input, select, textarea').forEach(function (field) {
            if (field.name === 'website' || !field.name) return;
            if (field.type === 'radio' && !field.checked) return;
            data[field.name] = field.value.trim();
        });
        return data;
    }

    // Wires one form: checks while typing, then on Send checks everything and sends.
    // extra(form) adds fields that are not inputs (the chosen service); done(form, data) shows the result.
    function initForm(form, extra, done) {
        var button = form.querySelector('button[type="submit"]');
        var buttonText = button.textContent;
        form.noValidate = true;   // our own messages below each box, instead of the browser's pop-ups

        form.querySelectorAll('input, select, textarea').forEach(function (field) {
            if (field.type === 'radio') {
                field.addEventListener('change', function () { showProblem(field.closest('.gender-options'), ''); });
                return;
            }
            field.addEventListener('blur', function () { if (field.value.trim() !== '') showProblem(field, fieldProblem(field)); });
            field.addEventListener('input', function () {
                if (field.classList.contains('error')) showProblem(field, fieldProblem(field));
                if (!form.querySelector('.error')) setFormMessage(form, '');
            });
        });

        form.addEventListener('submit', function (event) {
            event.preventDefault();
            if (!checkAll(form)) {
                setFormMessage(form, TEXT.fixFields);
                return;
            }
            setFormMessage(form, '');
            var data = values(form);
            if (extra) extra(data);
            var trap = form.querySelector('input[name="website"]');
            if (trap && trap.value !== '') {   // a robot filled the hidden box: look sent, send nothing
                done(form, data);
                return;
            }
            if (typeof window.emailjs === 'undefined') {
                setFormMessage(form, TEXT.unavailable);
                return;
            }
            button.disabled = true;
            button.textContent = TEXT.sending;
            window.emailjs.send(EMAILJS.serviceId, EMAILJS.templates[form.id], data, { publicKey: EMAILJS.publicKey })
                .then(function () { done(form, data); })
                .catch(function () { setFormMessage(form, TEXT.failed); })
                .then(function () {
                    button.disabled = false;
                    button.textContent = buttonText;
                });
        });
    }

    // ---------- Contact page ----------
    function initContact(form) {
        initForm(form, null, function () {
            var thanks = document.createElement('div');
            thanks.className = 'form-success';
            thanks.setAttribute('role', 'status');
            thanks.textContent = TEXT.contactSent;
            form.parentElement.appendChild(thanks);
            form.hidden = true;
        });
    }

    // ---------- Appointment page: choose a type of visit, then the form ----------
    function initAppointment(form) {
        var wrapper = document.getElementById('bookingForm');
        var chosenText = document.getElementById('selectedServiceText');
        var success = document.getElementById('successMessage');
        var cards = document.querySelectorAll('.option-card');
        var chosen = '';

        function choose(card) {
            cards.forEach(function (other) { other.classList.toggle('active', other === card); });
            chosen = card.getAttribute('data-service');
            chosenText.textContent = chosen;
            wrapper.hidden = false;
            wrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        cards.forEach(function (card) {
            card.addEventListener('click', function () { choose(card); });
            card.addEventListener('keydown', function (event) {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    choose(card);
                }
            });
        });

        var today = new Date();
        var pad = function (n) { return (n < 10 ? '0' : '') + n; };
        form.querySelector('input[type="date"]').min = today.getFullYear() + '-' + pad(today.getMonth() + 1) + '-' + pad(today.getDate());

        initForm(form, function (data) {
            data.service = chosen;
            if (!data.notes) data.notes = 'None';
        }, function (shownForm, data) {
            document.getElementById('successName').textContent = data.firstName + ' ' + data.lastName;
            document.getElementById('successService').textContent = data.service;
            document.getElementById('successDate').textContent = data.date;
            document.getElementById('successTime').textContent = data.time;
            shownForm.hidden = true;
            success.hidden = false;
        });

        document.getElementById('bookAgain').addEventListener('click', function () {
            form.reset();
            form.querySelectorAll('.error').forEach(function (field) { showProblem(field, ''); });
            success.hidden = true;
            form.hidden = false;
            cards.forEach(function (card) { card.classList.remove('active'); });
            chosen = '';
            chosenText.textContent = 'None selected';
            wrapper.hidden = true;
            document.querySelector('.appointment-options').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }

    if (typeof document !== 'undefined') {
        document.addEventListener('DOMContentLoaded', function () {
            var contact = document.getElementById('contactForm');
            var appointment = document.getElementById('appointmentForm');
            if (contact) initContact(contact);
            if (appointment) initAppointment(appointment);
        });
    }

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = { isTzMobile: isTzMobile, isEmail: isEmail, isTodayOrLater: isTodayOrLater, isAge: isAge, fieldProblem: fieldProblem, TEXT: TEXT };
    }
})();
