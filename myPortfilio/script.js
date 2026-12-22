const themeToggle = document.querySelector('#themeToggle');
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light') document.body.classList.add('light');
function updateThemeIcon(){
  const icon = themeToggle.querySelector('i');
  icon.className = document.body.classList.contains('light') ? 'bi bi-moon-stars' : 'bi bi-sun';
}
updateThemeIcon();
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  localStorage.setItem('portfolio-theme', document.body.classList.contains('light') ? 'light' : 'dark');
  updateThemeIcon();
});
document.querySelector('#year').textContent = new Date().getFullYear();

document.querySelector('#contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const name = new FormData(event.currentTarget).get('name').trim();
  const status = document.querySelector('#formMessage');
  status.textContent = `Thanks, ${name}! Your email app can be connected here to send this message.`;
  event.currentTarget.reset();
});

// Close the mobile menu after choosing a section.
document.querySelectorAll('#navMenu .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const menu = document.querySelector('#navMenu');
    if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});