// Пружинное появление всех объектов при скролле
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    let i = 0;
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${i * 65}ms`;
        entry.target.classList.add('visible');
        i += 1;
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.08,
    rootMargin: '0px 0px -24px 0px',
  }
);

reveals.forEach((el) => observer.observe(el));

// Мобильное меню
const burgerBtn = document.getElementById('burgerBtn');
const navMenu = document.getElementById('navMenu');

burgerBtn.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  burgerBtn.classList.toggle('active', open);
});

navMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    burgerBtn.classList.remove('active');
  });
});

// Модальное окно новости с фотографией
const modal = document.getElementById('newsModal');
const modalTitle = document.getElementById('modalTitle');
const modalMeta = document.getElementById('modalMeta');
const modalBody = document.getElementById('modalBody');
const modalImg = document.getElementById('modalImg');
const modalClose = document.getElementById('modalClose');

document.querySelectorAll('.gnews-card').forEach((card) => {
  card.addEventListener('click', () => {
    const imgSrc = card.dataset.img;
    modalTitle.textContent = card.dataset.title;
    modalMeta.textContent = card.dataset.meta;
    modalBody.textContent = card.dataset.full;

    modalImg.src = imgSrc;
    modalImg.alt = card.dataset.title;
    modalImg.className = '';
    if (imgSrc.endsWith('.svg') || imgSrc.endsWith('fortnite.png')) {
      modalImg.classList.add('contain');
    } else if (imgSrc.includes('gaben')) {
      modalImg.classList.add('face');
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  });
});

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});
