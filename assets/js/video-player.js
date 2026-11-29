/* ==========================================================================
   SheRisingNorth — Video Section: Filter + YouTube Lazy Facade
   ========================================================================== */

(function () {
  'use strict';

  /* ── 1. Filter Buttons ─────────────────────────────────────────────────── */
  const filterBtns = document.querySelectorAll('.video-filter-btn');
  const videoCards = document.querySelectorAll('.video-card');

  if (filterBtns.length && videoCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Update active state
        filterBtns.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        const cat = btn.dataset.videoCat;

        videoCards.forEach(card => {
          const hide = cat !== 'all' && card.dataset.videoCat !== cat;
          card.classList.toggle('is-hidden', hide);
          // Animate back in
          if (!hide) {
            card.style.animation = 'none';
            card.offsetHeight; // reflow
            card.style.animation = '';
          }
        });
      });
    });
  }

  /* ── 2. YouTube Lazy Facade (click-to-play) ────────────────────────────── */
  document.querySelectorAll('.video-card__player').forEach(player => {
    // Make focusable for keyboard users
    player.setAttribute('tabindex', '0');
    player.setAttribute('role', 'button');
    const card = player.closest('.video-card');
    const title = card?.querySelector('.video-card__body h3')?.textContent || 'Play video';
    player.setAttribute('aria-label', `Play: ${title}`);

    function activatePlayer() {
      const ytId = card?.dataset.youtubeId?.trim();

      if (!ytId) {
        // Keep visitor on the site: show inline notice instead of redirecting to YouTube
        if (!player.querySelector('.video-card__notice')) {
          const notice = document.createElement('div');
          notice.className = 'video-card__notice';
          notice.innerHTML = '<strong>Coming Soon</strong><span>This film will play right here on the site once the video link is published.</span>';
          player.appendChild(notice);
        }
        return;
      }

      // Build privacy-enhanced embed iframe
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0&modestbranding=1&color=white`;
      iframe.title = title;
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      iframe.loading = 'lazy';
      iframe.style.cssText = 'width:100%;height:100%;border:0;position:absolute;inset:0;';

      // Swap facade for iframe
      player.innerHTML = '';
      player.style.cursor = 'default';
      player.appendChild(iframe);
    }

    player.addEventListener('click', activatePlayer);
    player.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activatePlayer();
      }
    });
  });

})();
