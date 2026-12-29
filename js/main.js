// Cabinet YAH — script principal

document.addEventListener('DOMContentLoaded', () => {
  // Lien de navigation actif selon la page courante
  const pageName = (path) => (path.split('/').pop() || 'index').replace(/\.html$/, '');
  const current = pageName(window.location.pathname);
  document.querySelectorAll('.nav__links a, .bottom-nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && pageName(href) === current) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  // Menu "Plus" de la barre de navigation mobile
  const bottomNav = document.querySelector('.bottom-nav');
  const moreToggle = document.querySelector('.bottom-nav__more-toggle');
  if (bottomNav && moreToggle) {
    if (bottomNav.querySelector('.bottom-nav__more .bottom-nav__link.active')) {
      moreToggle.classList.add('active');
    }
    moreToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = bottomNav.classList.toggle('open');
      moreToggle.setAttribute('aria-expanded', String(isOpen));
    });
    bottomNav.querySelectorAll('.bottom-nav__more .bottom-nav__link').forEach(link => {
      link.addEventListener('click', () => {
        bottomNav.classList.remove('open');
        moreToggle.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && bottomNav.classList.contains('open')) {
        bottomNav.classList.remove('open');
        moreToggle.setAttribute('aria-expanded', 'false');
        moreToggle.focus();
      }
    });
    document.addEventListener('click', (e) => {
      if (bottomNav.classList.contains('open') && !bottomNav.contains(e.target)) {
        bottomNav.classList.remove('open');
        moreToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Année dynamique dans le footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Animation d'apparition au scroll
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  // Effet d'ombre sur l'en-tête au défilement
  const header = document.querySelector('.header');
  const backToTop = document.createElement('button');
  backToTop.className = 'back-to-top';
  backToTop.setAttribute('aria-label', 'Retour en haut de page');
  backToTop.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>';
  document.body.appendChild(backToTop);

  const onScroll = () => {
    const scrolled = window.scrollY > 40;
    if (header) header.classList.toggle('is-scrolled', scrolled);
    backToTop.classList.toggle('is-visible', window.scrollY > 500);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener('click', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  // Formulaire de contact — envoi par email ou par message WhatsApp, sans backend
  const form = document.getElementById('contact-form');
  const methodBtns = document.querySelectorAll('.contact-method__btn');
  let contactMethod = 'email';

  methodBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      methodBtns.forEach(b => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      contactMethod = btn.dataset.method;
      const submitBtn = form && form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.textContent = contactMethod === 'whatsapp' ? 'Envoyer sur WhatsApp' : 'Envoyer le message';
      }
    });
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const nom = data.get('nom') || '';
      const email = data.get('email') || '';
      const telephone = data.get('telephone') || '';
      const objet = data.get('objet') || 'Demande de contact';
      const message = data.get('message') || '';

      const successBox = document.querySelector('.form-success');

      if (contactMethod === 'whatsapp') {
        if (successBox) {
          successBox.classList.add('show');
          successBox.textContent = 'WhatsApp va s\'ouvrir avec votre message pré-rempli à destination du cabinet.';
        }
        const text = `Bonjour, je suis ${nom}.\nObjet : ${objet}\nTéléphone : ${telephone}\nEmail : ${email}\n\n${message}`;
        window.location.href = `https://wa.me/2250153203637?text=${encodeURIComponent(text)}`;
      } else {
        if (successBox) {
          successBox.classList.add('show');
          successBox.textContent = 'Votre messagerie va s\'ouvrir avec votre message pré-rempli à destination du cabinet.';
        }
        const body = `Nom : ${nom}\r\nEmail : ${email}\r\nTéléphone : ${telephone}\r\n\r\n${message}`;
        window.location.href = `mailto:cab.justice.yah@gmail.com?subject=${encodeURIComponent(objet)}&body=${encodeURIComponent(body)}`;
      }
    });
  }
});
