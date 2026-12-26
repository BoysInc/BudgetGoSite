/* Scroll choreography with GSAP ScrollTrigger and SplitText. Every scene is skipped under reduced motion. */
(function () {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gsap = window.gsap;

  // Without GSAP, drop the hidden start states so nothing stays invisible.
  if (!gsap || !window.ScrollTrigger) { root.classList.remove('motion'); return; }
  if (reduceMotion) return;

  gsap.registerPlugin(window.ScrollTrigger, window.SplitText);
  const ScrollTrigger = window.ScrollTrigger;
  const money = window.BudgetGoMoney;

  document.fonts.ready.then(function () {
    introHero();
    splitHeadings();
    dealPosters('.inputs');
    sortingScene();
    insightPosters();
    analyticsScene();
    phoneScenes();
    privacyWords();
    closingScene();
    ScrollTrigger.refresh();
  });

  /** Counts an element from zero to its data-count amount. */
  function countUp(el, duration) {
    const raw = el.dataset.count;
    const target = Number(raw);
    const decimals = money.decimalsOf(raw);
    const isMoney = el.textContent.trim().charAt(0) === '$';
    const state = { v: 0 };
    return gsap.to(state, {
      v: target, duration: duration || 1.6, ease: 'power3.out',
      onUpdate: function () { el.textContent = isMoney ? money.formatMoney(state.v, decimals) : Math.round(state.v).toString(); }
    });
  }

  /** Prepares an SVG path to be drawn by animating its dash offset. */
  function primeDraw(path) {
    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: path.classList.contains('draw--dash') ? '6 7' : length, strokeDashoffset: length });
    return length;
  }

  function introHero() {
    const hero = document.querySelector('.hero');
    const title = hero.querySelector('[data-split]');
    // No mask: a clipping mask cuts the glyphs at this tight leading.
    const split = new window.SplitText(title, { type: 'words' });
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, onComplete: function () { hero.querySelector('.hero__fan').classList.add('is-ready'); } });
    tl.from(split.words, { yPercent: 40, opacity: 0, filter: 'blur(10px)', duration: 1.3, stagger: 0.07 })
      .from(hero.querySelectorAll('[data-reveal]'), { y: 26, opacity: 0, duration: 1, stagger: 0.08 }, 0.25)
      .from('.fan--center', { yPercent: 40, opacity: 0, duration: 1.6 }, 0.2)
      .from('.fan--left', { yPercent: 50, rotate: 0, xPercent: -50, opacity: 0, duration: 1.7 }, 0.35)
      .from('.fan--right', { yPercent: 50, rotate: 0, xPercent: -50, opacity: 0, duration: 1.7 }, 0.35);
    title.dataset.split = 'done';

    // The side phones fan out further as the hero scrolls away.
    gsap.to('.fan--left', { rotate: -14, yPercent: -6, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.fan--right', { rotate: 14, yPercent: -6, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  }

  function splitHeadings() {
    document.querySelectorAll('[data-split]:not([data-split="done"])').forEach(function (heading) {
      const split = new window.SplitText(heading, { type: 'lines' });
      gsap.from(split.lines, { yPercent: 40, opacity: 0, filter: 'blur(8px)', duration: 1.1, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: heading, start: 'top 85%' } });
    });
    document.querySelectorAll('.section-head .lead, .sort__copy .lead, .modes .lead').forEach(function (el) {
      gsap.from(el, { y: 24, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
    });
  }

  function sortingScene() {
    const list = document.querySelector('[data-sort-list]');
    const rows = Array.from(list.querySelectorAll('.sort-row'));
    const count = document.querySelector('[data-sort-count]');
    const label = document.querySelector('.sort__label');
    gsap.from(rows, { x: 60, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: list, start: 'top 80%' } });
    ScrollTrigger.create({
      trigger: list, start: 'top 55%', once: true,
      onEnter: function () {
        const ai = document.querySelector('.sort__ai');
        const status = document.querySelector('[data-sort-status]');
        rows.forEach(function (row, i) {
          // The scan sweeps first, then the category lands as the light passes.
          gsap.delayedCall(0.3 + i * 0.6, function () { row.classList.add('is-scanning'); });
          gsap.delayedCall(0.65 + i * 0.6, function () {
            row.classList.add('is-sorted');
            if (i === rows.length - 1) { ai.classList.add('is-done'); status.textContent = window.BudgetGoI18n.t('Sorted by AI'); }
            gsap.fromTo(row, { scale: 1 }, { scale: 1.03, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' });
            const left = rows.length - i - 1;
            count.textContent = left === 0 ? '✓' : String(left);
            if (left === 0) label.textContent = window.BudgetGoI18n.t('All sorted');
          });
        });
      }
    });
  }

  /** Deals a section's poster cards in and slides each phone up into its card. */
  function dealPosters(section) {
    return gsap.timeline({ scrollTrigger: { trigger: section + ' .posters', start: 'top 80%', once: true } })
      .from(section + ' .poster', { y: 80, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'expo.out' })
      .from(section + ' .poster__phone', { yPercent: 25, duration: 1.1, stagger: 0.12, ease: 'expo.out' }, 0.15);
  }

  /** Plays each story once its phone has arrived. */
  function insightPosters() {
    dealPosters('.insights')
      .from('.week-blocks i', { scaleY: 0, duration: 0.9, stagger: 0.08, ease: 'expo.out' }, 0.5)
      .from('.echo b', { yPercent: -60, opacity: 0, duration: 0.8, stagger: 0.09, ease: 'expo.out' }, 0.6)
      .from('.badge', { scale: 0, rotation: -40, duration: 1, ease: 'back.out(1.6)' }, 0.75)
      .from('.versus p', { scaleY: 0, duration: 1, stagger: 0.15, ease: 'expo.out' }, 0.9);
  }

  function analyticsScene() {
    ScrollTrigger.batch('.widget', {
      start: 'top 85%', once: true,
      onEnter: function (batch) {
        gsap.from(batch, { y: 60, opacity: 0, duration: 1, stagger: 0.1, ease: 'expo.out' });
        batch.forEach(function (widget) {
          widget.classList.add('is-in');
          widget.querySelectorAll('[data-count]').forEach(function (el) { countUp(el, 1.8); });
          widget.querySelectorAll('.draw').forEach(function (path) {
            primeDraw(path);
            gsap.to(path, { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut', delay: 0.2 });
          });
          widget.querySelectorAll('.area').forEach(function (area) { gsap.from(area, { opacity: 0, duration: 1.4, delay: 0.8 }); });
        });
      }
    });
  }

  /** Real-screen phones rise in with their companion cards; chips stagger in like notifications. */
  function phoneScenes() {
    document.querySelectorAll('.banks, .due').forEach(function (section) {
      const tl = gsap.timeline({ scrollTrigger: { trigger: section, start: 'top 70%' } });
      tl.from(section.querySelector('.iphone'), { y: 90, rotate: section.classList.contains('banks') ? -6 : 6, opacity: 0, duration: 1.3, ease: 'expo.out' })
        .from(section.querySelectorAll('.bank-card, .due-row, .banks__points li'), { x: 40, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'back.out(1.5)' }, 0.35);
      gsap.to(section.querySelector('.iphone'), { yPercent: -6, ease: 'none', scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }

  /** Brightens the privacy statement word by word, then lifts the four safeguard cards in. */
  function privacyWords() {
    const text = document.querySelector('[data-words]');
    const words = text.textContent.trim().split(/\s+/);
    text.setAttribute('aria-label', text.textContent.trim());
    text.innerHTML = words.map(function (w) { return '<span class="w" aria-hidden="true">' + w + ' </span>'; }).join('');
    gsap.to(text.querySelectorAll('.w'), { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: text, start: 'top 80%', end: 'bottom 45%', scrub: true } });
    gsap.from('.privacy-first__card', { y: 50, opacity: 0, duration: 1, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.privacy-first__cards', start: 'top 80%' } });
  }

  function closingScene() {
    const card = document.querySelector('.closing__card');
    gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 80%' } })
      .from(card, { scale: 0.92, borderRadius: 80, duration: 1.4, ease: 'expo.out' })
      .from('.iphone--closing', { yPercent: 40, opacity: 0, duration: 1.5, ease: 'expo.out' }, 0.25)
      .from('.closing__chip', { scale: 0.6, opacity: 0, duration: 0.9, stagger: 0.15, ease: 'back.out(1.8)' }, 0.8);
  }
})();
