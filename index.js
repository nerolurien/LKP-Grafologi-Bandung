document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.style.top = '10px';
    } else {
      header.style.top = '20px';
    }
  });

  const track = document.getElementById('way-track');
  const prevBtn = document.getElementById('way-prev');
  const nextBtn = document.getElementById('way-next');
  const dotsWrapper = document.getElementById('way-dots');
  
  if (track && prevBtn && nextBtn && dotsWrapper) {
    const cards = Array.from(track.children);
    let slideIndex = 0;
    const visibleCards = 3;
    const maxIndex = cards.length - visibleCards;

    function updateSlider() {
      if (slideIndex > maxIndex) slideIndex = maxIndex;
      if (slideIndex < 0) slideIndex = 0;

      const gap = 24;
      const firstCard = cards[0];
      if (firstCard) {
        const cardWidth = firstCard.getBoundingClientRect().width;
        const offset = slideIndex * (cardWidth + gap);
        track.style.transform = `translateX(-${offset}px)`;
      }

      prevBtn.disabled = (slideIndex === 0);
      nextBtn.disabled = (slideIndex === maxIndex);

      const dots = dotsWrapper.querySelectorAll('.dot');
      dots.forEach((dot, idx) => {
        dot.classList.remove('active');
        if (idx === 0 && slideIndex < 2) dot.classList.add('active');
        if (idx === 1 && slideIndex >= 2) dot.classList.add('active');
      });
    }

    function setupDots() {
      const numDots = 2;
      dotsWrapper.innerHTML = '';
      for (let i = 0; i < numDots; i++) {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.setAttribute('data-index', i);
        
        dot.addEventListener('click', () => {
          slideIndex = i === 0 ? 0 : 2;
          updateSlider();
        });
        dotsWrapper.appendChild(dot);
      }
    }

    nextBtn.addEventListener('click', () => {
      if (slideIndex < maxIndex) {
        slideIndex++;
        updateSlider();
      }
    });

    prevBtn.addEventListener('click', () => {
      if (slideIndex > 0) {
        slideIndex--;
        updateSlider();
      }
    });

    setupDots();
    setTimeout(updateSlider, 150);

    window.addEventListener('resize', updateSlider);
  }

});
