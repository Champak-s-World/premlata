
const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => [...root.querySelectorAll(sel)];

document.addEventListener('DOMContentLoaded', () => {
  const toggle = $('#menuToggle');
  const nav = $('#siteNav');
  if(toggle && nav){
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
  }
  $$('.dropdown > button').forEach(btn => {
    btn.addEventListener('click', (e) => {
      if(window.matchMedia('(max-width:920px)').matches){
        e.preventDefault();
        btn.parentElement.classList.toggle('open');
      }
    });
  });

  const slides = $$('.slide');
  if(slides.length){
    let index = 0;
    slides[0].classList.add('active');
    setInterval(() => {
      slides[index].classList.remove('active');
      index = (index + 1) % slides.length;
      slides[index].classList.add('active');
    }, 3500);
  }

  const searchInput = $('#gallerySearch');
  if(searchInput){
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.toLowerCase().trim();
      $$('.gallery-grid a').forEach(a => {
        a.style.display = a.dataset.name.toLowerCase().includes(q) ? '' : 'none';
      });
    });
  }

  const contactForm = $('#contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(contactForm).entries());
      const subject = encodeURIComponent('Website enquiry from ' + (data.name || 'visitor'));
      const body = encodeURIComponent(`Name: ${data.name || ''}\nEmail: ${data.email || ''}\nMobile: ${data.mobile || ''}\n\nMessage:\n${data.message || ''}`);
      window.location.href = `mailto:premlata.iti.vns@gmail.com?subject=${subject}&body=${body}`;
    });
  }
});
