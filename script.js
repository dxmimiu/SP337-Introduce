// Tabs
const tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
const panels = {
  about: document.getElementById('tab-about'),
  projects: document.getElementById('tab-projects'),
  articles: document.getElementById('tab-articles')
};
tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-tab');
    tabButtons.forEach((b) => b.classList.toggle('active', b === btn));
    Object.entries(panels).forEach(([key, el]) => el.classList.toggle('active', key === target));
  });
});

// Theme toggle (dark unchanged, light -> ivory background)
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const root = document.documentElement;
    const isLight = root.dataset.theme === 'light';
    if (isLight) {
      root.dataset.theme = '';
      root.style.setProperty('--primary', '#6c9eff');
      root.style.setProperty('--accent', '#9b6cff');
    } else {
      root.dataset.theme = 'light';
      root.style.setProperty('--primary', '#4c7dff');
      root.style.setProperty('--accent', '#8b6bff');
    }
  });
}

// Apply data-bg images to elements
document.querySelectorAll('[data-bg]').forEach((el) => {
  const url = el.getAttribute('data-bg');
  if (url) {
    el.style.backgroundImage = `url('${url}')`;
  }
});


