Pair CSS Scroll Snap with unique anchor links inside each slide. For a reliable, cross-browser pure-CSS setup, each slide holds its own "previous" and "next" arrow links positioned over the left and right edges.

1. The HTML Structure

Wraps all .carousel-wrapper blocks inside a single .portfolio-grid container. Note that because the JavaScript handles the scrolling, you no longer need unique id attributes on every single slide—just keep the href="#slide-2" style links as a fallback in case someone has JavaScript disabled.

Prefix slide IDs by project (e.g., p1-s1, p2-s1) so clicking an arrow in Project 2 doesn't jump the page up to Project 1.

<div class="portfolio-grid">

  <!-- PROJECT 1 -->
  <div class="carousel-wrapper">
    <div class="carousel" aria-label="Project 1 Media Gallery">
      <div class="slide" id="p1-s1">
        <img src="project1-img1.jpg" alt="Project 1 preview" loading="lazy">
        <a href="#p1-s2" class="arrow next" aria-label="Next slide">&#10095;</a>
      </div>
      <div class="slide" id="p1-s2">
        <video src="project1-demo.mp4" autoplay loop muted playsinline preload="metadata"></video>
        <a href="#p1-s1" class="arrow prev" aria-label="Previous slide">&#10094;</a>
        <a href="#p1-s3" class="arrow next" aria-label="Next slide">&#10095;</a>
      </div>
      <div class="slide" id="p1-s3">
        <img src="project1-img2.jpg" alt="Project 1 detail" loading="lazy">
        <a href="#p1-s2" class="arrow prev" aria-label="Previous slide">&#10094;</a>
      </div>
    </div>
  </div>

  <!-- PROJECT 2 -->
  <div class="carousel-wrapper">
    <div class="carousel" aria-label="Project 2 Media Gallery">
      <div class="slide" id="p2-s1">
        <img src="project2-img1.jpg" alt="Project 2 preview" loading="lazy">
        <a href="#p2-s2" class="arrow next" aria-label="Next slide">&#10095;</a>
      </div>
      <div class="slide" id="p2-s2">
        <img src="project2-img2.jpg" alt="Project 2 detail" loading="lazy">
        <a href="#p2-s1" class="arrow prev" aria-label="Previous slide">&#10094;</a>
      </div>
    </div>
  </div>

  <!-- Add as many .carousel-wrapper items as you need -->

</div>

2. The CSS Styling

grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)) automatically stacks posts into 1 column on phones, 2 columns on tablets, and 3 columns on standard desktop screens. position: relative on .slide allows semi-transparent circular arrow overlays on the left and right edges, similar to Instagram's desktop UI.

/* Responsive Grid Container */
.portfolio-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
  max-width: 1050px; /* Keeps 3 columns at a clean, readable size */
  margin: 0 auto;
  padding: 20px;
}

.carousel-wrapper {
  width: 100%;
  min-width: 0; /* Prevents flex/grid blowout on some browsers */
}

.carousel {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  border-radius: 8px;
  gap: 12px;
  
  /* Hide scrollbars */
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.carousel::-webkit-scrollbar {
  display: none;
}

.slide {
  position: relative;
  flex: 0 0 100%;
  scroll-snap-align: center;
  aspect-ratio: 4 / 5;
  background-color: #111;
  border-radius: 8px;
  overflow: hidden;
}

.slide img,
.slide video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* Overlaid Prev/Next Arrows */
.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.55);
  color: #fff;
  text-decoration: none;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease;
  z-index: 2;
}

.arrow:hover {
  background-color: rgba(0, 0, 0, 0.85);
}

.arrow.prev {
  left: 10px;
}

.arrow.next {
  right: 10px;
}

• One Caveat: Because <a href="#p1-s2"> is a native HTML anchor link, clicking an arrow on desktop will scroll the carousel horizontally, and the browser will also scroll the page vertically so the carousel sits near the top of the viewport. (Trackpad/touch swiping won't trigger this vertical jump).
• Video Controls vs. Arrows: If you put a <video controls> inside a slide, the default browser play/scrub bar sits at the very bottom, so your vertically centered arrows (top: 50%) will stay safely out of the way.
• Grid Layout: If you want multiple 4:5 carousels sitting side-by-side on desktop (like an Instagram profile grid), wrap your .carousel-wrapper blocks in a CSS Grid container (display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px;).

<script>
  document.querySelectorAll('.carousel .arrow').forEach(arrow => {
    arrow.addEventListener('click', (e) => {
      e.preventDefault();
      const carousel = arrow.closest('.carousel');
      const direction = arrow.classList.contains('next') ? 1 : -1;
      carousel.scrollBy({ left: carousel.clientWidth * direction, behavior: 'smooth' });
    });
  });
</script>
