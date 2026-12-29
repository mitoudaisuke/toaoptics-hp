const header = document.querySelector<HTMLElement>('.nav')!;
const toggle = document.querySelector<HTMLButtonElement>('.hamburger')!;
const menu = document.querySelector<HTMLElement>('#mobile-menu')!;

function setMenu(open: boolean) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (event) => {
  if (event.target instanceof Element && event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
window.matchMedia('(max-width: 768px)').addEventListener('change', () => setMenu(false));

const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
);
document.querySelectorAll('.fade-up').forEach((element) => observer.observe(element));
