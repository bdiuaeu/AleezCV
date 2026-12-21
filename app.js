(function () {
  const html = document.documentElement;
  try {
    if (localStorage.getItem('site_theme') === 'light') html.classList.remove('dark');
    else html.classList.add('dark');
  } catch (e) {}

  document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('themeBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        html.classList.toggle('dark');
        try {
          localStorage.setItem('site_theme', html.classList.contains('dark') ? 'dark' : 'light');
        } catch (e) {}
      });
    }

    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    if (menuBtn && mobileMenu) {
      menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
    }

    const page = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach((a) => {
      if (a.getAttribute('href') === page) a.classList.add('active');
    });

    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-copy');
        if (navigator.clipboard) navigator.clipboard.writeText(val).catch(() => {});
        const orig = btn.textContent;
        btn.textContent = 'تم النسخ ✓';
        setTimeout(() => (btn.textContent = orig), 1600);
      });
    });
  });
})();
