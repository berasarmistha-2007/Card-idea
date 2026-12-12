document.addEventListener('DOMContentLoaded', () => {
  /* =========================================
     1. MULTI-PAGE NAVIGATION CONTROLLER
     ========================================= */
  const pages = document.querySelectorAll('.card-page');
  const stepDots = document.querySelectorAll('.step-dot');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const pageCounter = document.getElementById('page-counter');
  const restartBtn = document.getElementById('restart-btn');
  const showerBtn = document.getElementById('shower-btn');

  let currentStep = 0;

  function showPage(index) {
    if (index < 0 || index >= pages.length) return;
    currentStep = index;

    pages.forEach((page, idx) => {
      page.classList.toggle('active', idx === currentStep);
    });

    stepDots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentStep);
    });

    prevBtn.disabled = currentStep === 0;
    nextBtn.disabled = currentStep === pages.length - 1;
    pageCounter.textContent = `Page ${currentStep + 1} of ${pages.length}`;

    // Gentle marigold & hibiscus petal burst on page turn
    spawnPetalBurst(18);
  }

  // Click anywhere on a card to advance to the next page
  pages.forEach((page) => {
    page.addEventListener('click', () => {
      const nextStep = Number(page.dataset.next);
      showPage(nextStep);
    });
  });

  // Top step buttons
  stepDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      showPage(Number(dot.dataset.step));
    });
  });

  // Bottom Prev/Next buttons
  prevBtn.addEventListener('click', () => showPage(currentStep - 1));
  nextBtn.addEventListener('click', () => showPage(currentStep + 1));

  if (restartBtn) {
    restartBtn.addEventListener('click', () => showPage(0));
  }

  /* =========================================
     2. MARIGOLD & HIBISCUS PETAL SHOWER ENGINE
     ========================================= */
  const canvas = document.getElementById('petal-canvas');
  const ctx = canvas.getContext('2d');
  let petals = [];
  const petalColors = ['#ff9f1c', '#ffbf69', '#d90429', '#ef233c', '#ffd166'];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  class Petal {
    constructor(x = Math.random() * canvas.width, y = -20) {
      this.x = x;
      this.y = y;
      this.size = Math.random() * 7 + 5;
      this.speedY = Math.random() * 1.6 + 0.8;
      this.speedX = Math.random() * 1.4 - 0.7;
      this.angle = Math.random() * Math.PI * 2;
      this.spin = Math.random() * 0.04 - 0.02;
      this.color = petalColors[Math.floor(Math.random() * petalColors.length)];
    }

    update() {
      this.y += this.speedY;
      this.x += this.speedX + Math.sin(this.angle) * 0.5;
      this.angle += this.spin;
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle);
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, this.size, this.size * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function spawnPetalBurst(count = 25) {
    for (let i = 0; i < count; i++) {
      petals.push(new Petal(Math.random() * canvas.width, Math.random() * -120));
    }
  }

  // Keep a gentle ambient petal fall
  setInterval(() => {
    if (petals.length < 48) {
      petals.push(new Petal());
    }
  }, 420);

  if (showerBtn) {
    showerBtn.addEventListener('click', () => {
      spawnPetalBurst(65);
    });
  }

  function animatePetals() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    petals = petals.filter((p) => p.y < canvas.height + 30);
    petals.forEach((p) => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animatePetals);
  }

  spawnPetalBurst(22);
  animatePetals();
});