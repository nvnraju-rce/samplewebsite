const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
const links = [...nav.querySelectorAll('a')];
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
links.forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  links.forEach(item => item.classList.toggle('active', item === link));
}));
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.filter(entry => entry.isIntersecting).forEach(entry => {
      links.forEach(link => link.classList.toggle('active', link.hash === '#' + entry.target.id));
    });
  }, {rootMargin: '-20% 0px -55% 0px'});
  document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
}
