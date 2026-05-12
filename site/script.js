(function () {
  const grid = document.getElementById('grid');
  const modal = document.getElementById('modal');
  const modalFrame = document.getElementById('modalFrame');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalCredits = document.getElementById('modalCredits');
  const modalClose = document.getElementById('modalClose');
  const filters = document.querySelectorAll('.filter');

  function fmtDuration(sec) {
    const m = Math.floor(sec / 60);
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function tagFor(cat) {
    return { music: 'Music Video', film: 'Film', short: 'Short' }[cat] || cat;
  }

  function render(filter) {
    grid.innerHTML = '';
    const items = window.CATALOG.filter(v => filter === 'all' || v.category === filter);
    items.forEach((v, i) => {
      const card = document.createElement('article');
      card.className = `card ${v.layout} reveal`;
      card.dataset.id = v.id;
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', `Play ${v.title}`);
      card.innerHTML = `
        <div class="card-frame">
          <img src="thumbs/${v.id}.jpg" alt="${v.title}" loading="lazy" />
          <span class="card-tag">${tagFor(v.category)}</span>
          <span class="card-duration">${fmtDuration(v.duration)}</span>
          <button class="card-play" aria-hidden="true" tabindex="-1">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#f3efe7" stroke="#f3efe7" stroke-width="1"><path d="M8 5v14l11-7z"/></svg>
          </button>
        </div>
        <div class="card-meta">
          <h3 class="card-title">${v.title}</h3>
          <span class="card-num">${String(i + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')} · ${v.year}</span>
        </div>
      `;
      card.addEventListener('click', () => openModal(v));
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(v); }
      });
      grid.appendChild(card);
    });
    revealOnScroll();
  }

  function openModal(v) {
    modalTitle.textContent = v.title;
    modalDesc.textContent = v.description || '';
    modalCredits.textContent = v.credits || '';
    modalFrame.innerHTML = `
      <iframe src="https://player.vimeo.com/video/${v.id}?autoplay=1&color=e8c77a&title=0&byline=0&portrait=0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowfullscreen></iframe>
    `;
    modal.hidden = false;
    requestAnimationFrame(() => modal.setAttribute('data-open', 'true'));
    document.body.classList.add('modal-open');
  }

  function closeModal() {
    modal.removeAttribute('data-open');
    document.body.classList.remove('modal-open');
    setTimeout(() => {
      modalFrame.innerHTML = '';
      modal.hidden = true;
    }, 350);
  }

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.getAttribute('data-open') === 'true') closeModal();
  });

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render(btn.dataset.filter);
    });
  });

  // Reveal on scroll
  let io;
  function revealOnScroll() {
    if (io) io.disconnect();
    io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  }

  // Init
  document.getElementById('year').textContent = new Date().getFullYear();
  render('all');
})();
