// Zoom behavior: toggle zoom on the <figure> and the <img> inside it.
function toggleZoomFigure(figure) {
  if (!figure) return;
  const img = figure.querySelector('img');
  if (!img) return;

  figure.classList.toggle('zoomed');
  img.classList.toggle('zoomed');

  if (figure.classList.contains('zoomed')) {
    document.addEventListener('keydown', closeZoomOnEscape);
    document.addEventListener('click', closeZoomOnOutsideClick);
    // optional: prevent page scroll while zoomed
    document.body.style.overflow = 'hidden';
  } else {
    document.removeEventListener('keydown', closeZoomOnEscape);
    document.removeEventListener('click', closeZoomOnOutsideClick);
    document.body.style.overflow = '';
  }
}

function closeZoomOnEscape(e) {
  if (e.key === 'Escape') {
    const fig = document.querySelector('figure.zoomed');
    if (fig) toggleZoomFigure(fig);
  }
}

function closeZoomOnOutsideClick(e) {
  const fig = document.querySelector('figure.zoomed');
  if (!fig) return;
  // if click is outside the zoomed figure, close it
  if (!fig.contains(e.target)) {
    toggleZoomFigure(fig);
  }
}

document.addEventListener('DOMContentLoaded', function() {
  try {
    const figures = document.querySelectorAll('figure');
    figures.forEach(fig => {
      // clicking the figure toggles zoom
      fig.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleZoomFigure(this);
      });

      // clicking the image toggles zoom too (safeguard)
      const img = fig.querySelector('img');
      if (img) {
        img.addEventListener('click', function(e) {
          e.stopPropagation();
          toggleZoomFigure(this.closest('figure'));
        });
      }
    });
  } catch (err) {
    console.error('Zoom init error:', err);
  }
});

function scrollCarouselToSlide(carousel, slide) {
  const carouselLeft = carousel.getBoundingClientRect().left;
  const slideLeft = slide.getBoundingClientRect().left;
  carousel.scrollTo({
    left: carousel.scrollLeft + slideLeft - carouselLeft,
    behavior: 'smooth'
  });
}

document.querySelectorAll('.carousel').forEach(carousel => {
  const slides = Array.from(carousel.querySelectorAll('.slide'));
  if (slides.length < 2) return;

  const pagination = document.createElement('div');
  pagination.className = 'carousel-pagination';
  pagination.setAttribute('role', 'group');
  pagination.setAttribute(
    'aria-label',
    `${carousel.getAttribute('aria-label') || 'Carousel'} slide navigation`
  );

  const dots = slides.map((slide, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel-dot';
    dot.setAttribute('aria-label', `Go to slide ${index + 1} of ${slides.length}`);
    dot.addEventListener('click', () => scrollCarouselToSlide(carousel, slide));
    pagination.append(dot);
    return dot;
  });

  carousel.after(pagination);

  function updateActiveDot() {
    const carouselCenter =
      carousel.getBoundingClientRect().left + carousel.clientWidth / 2;
    let activeIndex = 0;
    let closestDistance = Infinity;

    slides.forEach((slide, index) => {
      const rect = slide.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - carouselCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        activeIndex = index;
      }
    });

    dots.forEach((dot, index) => {
      if (index === activeIndex) {
        dot.setAttribute('aria-current', 'true');
      } else {
        dot.removeAttribute('aria-current');
      }
    });
  }

  carousel.addEventListener('scroll', updateActiveDot, { passive: true });
  window.addEventListener('resize', updateActiveDot);
  updateActiveDot();
});

document.querySelectorAll('.carousel .arrow').forEach(arrow => {
  arrow.addEventListener('click', (e) => {
    const carousel = arrow.closest('.carousel');
    const target = document.getElementById(arrow.hash.slice(1));
    if (!carousel || !target || !carousel.contains(target)) return;

    e.preventDefault();
    scrollCarouselToSlide(carousel, target);
  });
});

