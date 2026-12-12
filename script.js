/* =========================================================
   Ranganath L — SDET Portfolio  ·  interactions
   ========================================================= */
(function () {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Nav: shadow on scroll, mobile toggle, active link ---------- */
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const links = document.querySelector('.nav__links');

  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  links.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );

  /* ---------- Active link highlight via IntersectionObserver ---------- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = new Map();
  document.querySelectorAll('.nav__links a[href^="#"]').forEach((a) => {
    navLinks.set(a.getAttribute('href').slice(1), a);
  });

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((a) => a.classList.remove('active'));
          const link = navLinks.get(entry.target.id);
          if (link) link.classList.add('active');
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  sections.forEach((s) => spy.observe(s));

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll(
    '.section__title, .about, .skills__group, .timeline__item, .project, .hero__intro'
  );
  revealEls.forEach((el) => el.classList.add('reveal'));

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('visible'));
  } else {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), (i % 4) * 80);
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02 }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  }

  /* ---------- Terminal typing animation ---------- */
  const term = document.getElementById('term');
  if (!term) return;

  // Each step: type a command, then print output line(s).
  const script = [
    { cmd: 'whoami' },
    { out: '<span class="ok">Ranganath L</span> · SDET · API &amp; Automation Testing' },
    { cmd: 'cat stack.txt' },
    { out: 'Playwright · Cypress · Mocha · Postman · <span class="accent">BDD/Cucumber</span>' },
    { out: 'TypeScript · JavaScript · Python' },
    { cmd: 'npm run test' },
    { out: '<span class="ok">✓</span> 390+ backend &amp; API test cases designed' },
    { out: '<span class="ok">✓</span> 300+ automated API &amp; BDD tests passing' },
    { out: '<span class="ok">✓</span> 4× Severity-1 defects isolated &amp; reported' },
    { out: '<span class="ok">✓</span> CI flakes, TS errors &amp; silent bugs fixed' },
    { out: '<span class="ok">All suites passing.</span> Ready to interview.' },
  ];

  if (prefersReduced) {
    // Render everything at once.
    term.innerHTML = script
      .map((s) =>
        s.cmd
          ? `<div class="term-line term-cmd"><span class="term-prompt">➜ ~</span>${s.cmd}</div>`
          : `<div class="term-line term-out">${s.out}</div>`
      )
      .join('');
    return;
  }

  let stepIdx = 0;
  const cursor = document.createElement('span');
  cursor.className = 'term-cursor';

  const typeCmd = (text, done) => {
    const line = document.createElement('div');
    line.className = 'term-line term-cmd';
    const promptSpan = document.createElement('span');
    promptSpan.className = 'term-prompt';
    promptSpan.textContent = '➜ ~';
    line.appendChild(promptSpan);
    const textSpan = document.createElement('span');
    line.appendChild(textSpan);
    line.appendChild(cursor);
    term.appendChild(line);

    let i = 0;
    const tick = () => {
      textSpan.textContent = text.slice(0, i);
      i++;
      if (i <= text.length) {
        setTimeout(tick, 45 + Math.random() * 45);
      } else {
        setTimeout(done, 380);
      }
    };
    tick();
  };

  const printOut = (html, done) => {
    const line = document.createElement('div');
    line.className = 'term-line term-out';
    line.innerHTML = html;
    line.style.opacity = '0';
    term.appendChild(line);
    line.appendChild(cursor);
    requestAnimationFrame(() => {
      line.style.transition = 'opacity .25s';
      line.style.opacity = '1';
    });
    setTimeout(done, 260);
  };

  const runStep = () => {
    if (stepIdx >= script.length) {
      // keep the blinking cursor on its own line at the end
      const tail = document.createElement('div');
      tail.className = 'term-line term-cmd';
      const p = document.createElement('span');
      p.className = 'term-prompt';
      p.textContent = '➜ ~';
      tail.appendChild(p);
      tail.appendChild(cursor);
      term.appendChild(tail);
      return;
    }
    const step = script[stepIdx++];
    if (step.cmd) typeCmd(step.cmd, runStep);
    else printOut(step.out, runStep);
  };

  // Start once the terminal scrolls into view.
  const startObs = new IntersectionObserver(
    (entries, obs) => {
      if (entries[0].isIntersecting) {
        setTimeout(runStep, 500);
        obs.disconnect();
      }
    },
    { threshold: 0.3 }
  );
  startObs.observe(term);
})();