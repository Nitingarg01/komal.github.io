const slides = Array.from(document.querySelectorAll('.slide'));
const dotsWrap = document.getElementById('dots');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const forgiveBtn = document.getElementById('forgiveBtn');
const toast = document.getElementById('toast');
const slider = document.querySelector('.slider');
const photoModal = document.getElementById('photoModal');
const closePhotoModalBtn = document.getElementById('closePhotoModal');
const photoBackdrop = document.getElementById('photoBackdrop');

let active = 0;
let autoTimer;
let touchStartX = 0;
let touchStartY = 0;

function renderDots() {
  dotsWrap.innerHTML = '';
  slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.className = `dot${index === active ? ' active' : ''}`;
    dot.setAttribute('aria-label', `Go to message ${index + 1}`);
    dot.addEventListener('click', () => {
      goTo(index);
      restartAuto();
    });
    dotsWrap.appendChild(dot);
  });
}

function goTo(index) {
  slides[active].classList.remove('active');
  active = (index + slides.length) % slides.length;
  slides[active].classList.add('active');
  renderDots();
}

function next() {
  goTo(active + 1);
}

function prev() {
  goTo(active - 1);
}

function startAuto() {
  autoTimer = setInterval(next, 3600);
}

function restartAuto() {
  clearInterval(autoTimer);
  startAuto();
}

function pauseAuto() {
  clearInterval(autoTimer);
}

function openPhotoModal() {
  if (!photoModal) {
    return;
  }

  photoModal.classList.add('show');
  photoModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closePhotoModal() {
  if (!photoModal) {
    return;
  }

  photoModal.classList.remove('show');
  photoModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

nextBtn.addEventListener('click', () => {
  next();
  restartAuto();
});

prevBtn.addEventListener('click', () => {
  prev();
  restartAuto();
});

if (slider) {
  slider.addEventListener('touchstart', (event) => {
    const touch = event.changedTouches[0];
    touchStartX = touch.clientX;
    touchStartY = touch.clientY;
    slider.classList.add('swiping');
    pauseAuto();
  }, { passive: true });

  slider.addEventListener('touchend', (event) => {
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStartX;
    const deltaY = touch.clientY - touchStartY;
    const swipeThreshold = 38;

    slider.classList.remove('swiping');

    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > swipeThreshold) {
      if (deltaX < 0) {
        next();
      } else {
        prev();
      }
    }

    restartAuto();
  }, { passive: true });
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    pauseAuto();
  } else {
    restartAuto();
  }
});

forgiveBtn.addEventListener('click', () => {
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
  setTimeout(openPhotoModal, 450);

  for (let i = 0; i < 12; i += 1) {
    setTimeout(() => {
      const heart = document.createElement('span');
      heart.textContent = '❤';
      heart.style.position = 'fixed';
      heart.style.left = `${Math.random() * 100}vw`;
      heart.style.bottom = '-20px';
      heart.style.opacity = '0.85';
      heart.style.fontSize = `${16 + Math.random() * 22}px`;
      heart.style.pointerEvents = 'none';
      heart.style.transition = 'transform 2.6s ease-out, opacity 2.6s ease-out';
      heart.style.transform = 'translateY(0)';
      document.body.appendChild(heart);

      requestAnimationFrame(() => {
        heart.style.transform = `translateY(-${240 + Math.random() * 260}px)`;
        heart.style.opacity = '0';
      });

      setTimeout(() => heart.remove(), 2800);
    }, i * 90);
  }
});

if (closePhotoModalBtn) {
  closePhotoModalBtn.addEventListener('click', closePhotoModal);
}

if (photoBackdrop) {
  photoBackdrop.addEventListener('click', closePhotoModal);
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && photoModal?.classList.contains('show')) {
    closePhotoModal();
  }
});

renderDots();
startAuto();
