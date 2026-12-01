const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(link => {
  if (link.getAttribute('href') === currentPage) link.classList.add('active');
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});
const tabButtons = document.querySelectorAll('.tab-button');
const forms = document.querySelectorAll('.contact-form');
tabButtons.forEach(button => button.addEventListener('click', () => {
  tabButtons.forEach(item => item.classList.remove('active'));
  forms.forEach(form => form.classList.remove('active-form'));
  button.classList.add('active');
  document.getElementById(button.dataset.tab).classList.add('active-form');
}));
const notice = document.querySelector('.notice');
document.querySelectorAll('.contact-form').forEach(form => form.addEventListener('submit', event => {
  event.preventDefault();
  notice.textContent = 'Bedankt! Je formulier is ingevuld. Voor echt verzenden moet nog een backend gekoppeld worden.';
  notice.classList.add('show');
  window.setTimeout(() => notice.classList.remove('show'), 4500);
  form.reset();
}));
