(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  if (menu && nav) {
    const close = () => { menu.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); };
    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') === 'true';
      menu.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', close));
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && nav.classList.contains('open')) { close(); menu.focus(); } });
    window.addEventListener('resize', () => { if (window.innerWidth > 760) close(); });
  }
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
  const copy = document.querySelector('.copy-email');
  const status = document.querySelector('.copy-status');
  if (copy && navigator.clipboard && window.isSecureContext) {
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText('sawshelnaysay@gmail.com'); status.textContent = 'Email copied.'; }
      catch { status.textContent = 'Unable to copy automatically. Select the email address to copy it.'; }
    });
  }
  if (nav && 'IntersectionObserver' in window) {
    const sections = [...document.querySelectorAll('main section[id]')];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          nav.querySelectorAll('a').forEach(a => {
            const active = a.hash === '#' + entry.target.id;
            a.classList.toggle('active', active);
            if (active) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
          });
        }
      });
    }, { rootMargin: '-24% 0px -55% 0px' });
    sections.forEach(section => observer.observe(section));
  }
  document.querySelector('.print-resume')?.addEventListener('click', () => window.print());
})();
