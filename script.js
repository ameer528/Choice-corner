
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.main-nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent =
  new Date().getFullYear();

document.getElementById('enquiry-form').addEventListener('submit', event => {
  event.preventDefault();

  const data = new FormData(event.currentTarget);

  const name = data.get('name').trim();
  const service = data.get('service');
  const details = data.get('details').trim();

  const message =
    `Hello Choice Corner! My name is ${name}.\n\n` +
    `I'm enquiring about: ${service}.\n` +
    (details ? `\nA few details: ${details}\n` : '') +
    `\nPlease let me know the next steps.`;

  window.open(
    `https://wa.me/2348023069191?text=${encodeURIComponent(message)}`,
    '_blank',
    'noopener'
  );
});
