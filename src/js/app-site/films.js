/* Short films: custom play buttons and the row's arrows. Without JavaScript the native controls stay on. */
(function () {
  const section = document.querySelector('.films');
  if (!section) return;
  const track = section.querySelector('.films__track');
  const films = Array.from(section.querySelectorAll('.film'));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  films.forEach(bindFilm);
  bindArrows();

  function bindFilm(film) {
    const video = film.querySelector('video');
    const button = film.querySelector('.film__play');
    video.controls = false;
    button.hidden = false;
    button.addEventListener('click', function () {
      video.controls = true;
      button.hidden = true;
      video.focus({ preventScroll: true });
      video.play().catch(function () { showPoster(video, button); });
    });
    video.addEventListener('play', function () { pauseOthers(video); });
    video.addEventListener('ended', function () { showPoster(video, button); });
  }

  /** Returns a film to its cover so it can be replayed. */
  function showPoster(video, button) {
    video.controls = false;
    video.load();
    button.hidden = false;
  }

  function pauseOthers(current) {
    films.forEach(function (film) {
      const video = film.querySelector('video');
      if (video !== current) video.pause();
    });
  }

  function bindArrows() {
    const previous = section.querySelector('[data-films-previous]');
    const next = section.querySelector('[data-films-next]');
    // Right-to-left pages scroll toward negative offsets.
    const direction = getComputedStyle(track).direction === 'rtl' ? -1 : 1;

    function move(step) {
      const cards = Math.max(1, Math.floor(track.clientWidth / films[0].offsetWidth) - 1);
      const distance = cards * (films[1].offsetLeft - films[0].offsetLeft);
      track.scrollBy({ left: step * Math.abs(distance) * direction, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    function update() {
      const offset = Math.abs(track.scrollLeft);
      previous.disabled = offset < 8;
      next.disabled = offset > track.scrollWidth - track.clientWidth - 8;
    }

    previous.addEventListener('click', function () { move(-1); });
    next.addEventListener('click', function () { move(1); });
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }
})();
