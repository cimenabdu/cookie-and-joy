const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.classList.toggle('active', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('menu-open', isOpen);
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  });
});

const boxSize = document.querySelector('#boxSize');
const cookieCount = document.querySelector('#cookieCount');
const miniBox = document.querySelector('.mini-box');

function updateBox() {
  const value = Number(boxSize.value);
  cookieCount.textContent = `${value} cookies`;
  miniBox.innerHTML = '';
  for (let i = 0; i < value; i += 1) {
    const cookie = document.createElement('span');
    miniBox.appendChild(cookie);
  }
}

boxSize.addEventListener('input', updateBox);
updateBox();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
