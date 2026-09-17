/* ==========================================================================
   TECHMANTRA 3.2 - High-Impact 3D Physics, Parallax & Navigation Engine
   School of Engineering & Technology (SET) | Shri Guru Ram Rai University (SGRRU)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Sample Applicants in LocalStorage
  initDefaultStorage();

  // 2. Setup Interactive Cyber Constellation Canvas
  initParticleBackground();

  // 3. Setup Ambient Dynamic Cursor Spotlight
  initCursorSpotlight();

  // 4. Setup True 3D Multi-Layer Parallax Engine
  init3DParallaxEngine();

  // 5. Fixed Navbar, Scroll-Spy & Mobile Menu Toggle
  initNavigation();

  // 6. Clickable Lightbox Photo Viewer
  initLightboxViewer();
});

/* ==========================================================================
   1. Storage Initialization
   ========================================================================== */
function initDefaultStorage() {
  const versionKey = 'techmantra_storage_v5';
  if (!localStorage.getItem(versionKey)) {
    const sampleMembers = [
      {
        id: 'TM-2026-1084',
        name: 'Priyanshu Sharma',
        roll: 'SGRR2024CSE042',
        email: 'priyanshu.sharma@sgrru.ac.in',
        phone: '9876543210',
        course: 'B.Tech CSE',
        semester: '3rd Semester',
        github: 'https://github.com/priyanshu',
        sop: 'Passionate about web applications and software engineering.',
        status: 'Interview Pending',
        date: '2026-08-01'
      }
    ];
    localStorage.setItem('techmantra_members', JSON.stringify(sampleMembers));
    localStorage.setItem(versionKey, 'true');
  }
}

function getStoredMembers() {
  return JSON.parse(localStorage.getItem('techmantra_members')) || [];
}

function saveMember(memberObj) {
  const members = getStoredMembers();
  members.unshift(memberObj);
  localStorage.setItem('techmantra_members', JSON.stringify(members));
}

/* ==========================================================================
   2. Interactive Cyber Constellation Canvas (Reactive to Cursor)
   ========================================================================== */
function initParticleBackground() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const mouse = { x: null, y: null, radius: 150 };

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = Math.min(Math.floor(width / 16), 85);

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.75,
      vy: (Math.random() - 0.5) * 0.75,
      radius: Math.random() * 2 + 1,
      color: Math.random() > 0.5 ? 'rgba(0, 240, 255, ' : 'rgba(99, 102, 241, '
    });
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      let p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      // Mouse interactive deflection
      if (mouse.x !== null && mouse.y !== null) {
        let dx = p.x - mouse.x;
        let dy = p.y - mouse.y;
        let dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          let force = (mouse.radius - dist) / mouse.radius;
          p.x += (dx / dist) * force * 2;
          p.y += (dy / dist) * force * 2;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color + '0.75)';
      ctx.fill();

      // Connect near particles
      for (let j = i + 1; j < particles.length; j++) {
        let p2 = particles[j];
        let dx = p.x - p2.x;
        let dy = p.y - p2.y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(0, 240, 255, ${0.2 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.65;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   3. Ambient Dynamic Cursor Spotlight
   ========================================================================== */
function initCursorSpotlight() {
  const glow = document.getElementById('cursor-glow');
  if (!glow) return;

  if (window.innerWidth > 768) {
    window.addEventListener('mousemove', (e) => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    });
  } else {
    glow.style.display = 'none';
  }
}

/* ==========================================================================
   4. True 3D Multi-Layer Parallax Engine
   ========================================================================== */
function init3DParallaxEngine() {
  if (window.innerWidth < 1024) return;

  const tiltCards = document.querySelectorAll('.tilt-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });
}

/* ==========================================================================
   5. Fixed Navbar, Scroll-Spy & Mobile Menu Toggle (Rock Solid)
   ========================================================================== */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  // Scroll effect & active tracking
  const handleScroll = () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active Section Tracking
    const sections = document.querySelectorAll('section[id]');
    let current = 'home';
    const scrollPos = window.scrollY + 160;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute('id');
      }
    });

    if (window.scrollY < 120) current = 'home';

    document.querySelectorAll('.nav-link').forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial check

  if (mobileToggle && navMenu) {
    const closeMobileMenu = () => {
      navMenu.classList.remove('active');
      mobileToggle.classList.remove('active');
      const icon = mobileToggle.querySelector('i');
      if (icon) icon.className = 'fa-solid fa-bars';
    };

    const toggleMobileMenu = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isActive = navMenu.classList.toggle('active');
      mobileToggle.classList.toggle('active', isActive);
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.className = isActive ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
      }
    };

    mobileToggle.addEventListener('click', toggleMobileMenu);

    // Close menu when clicking ANY link in header (nav-links or Apply Now button)
    document.querySelectorAll('.header-nav a').forEach((link) => {
      link.addEventListener('click', () => {
        closeMobileMenu();
      });
    });

    // Close menu when tapping outside navbar
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('active') && !navbar.contains(e.target)) {
        closeMobileMenu();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMobileMenu();
    });
  }
}

/* ==========================================================================
   6. Clickable Lightbox Photo Viewer
   ========================================================================== */
function initLightboxViewer() {
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const btnCloseLightbox = document.getElementById('btnCloseLightbox');

  if (!lightboxModal || !lightboxImg) return;

  const clickableImages = document.querySelectorAll('.clickable-img');

  clickableImages.forEach(img => {
    img.addEventListener('click', (e) => {
      const src = e.target.currentSrc || e.target.src;
      const alt = e.target.alt || 'TechMantra Event Photo';

      lightboxImg.src = src;
      if (lightboxCaption) lightboxCaption.innerText = alt;
      lightboxModal.classList.add('active');
    });
  });

  if (btnCloseLightbox) {
    btnCloseLightbox.addEventListener('click', () => {
      lightboxModal.classList.remove('active');
    });
  }

  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) {
      lightboxModal.classList.remove('active');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
      lightboxModal.classList.remove('active');
    }
  });
}

/* ==========================================================================
   8. Global Toast Notification Utility
   ========================================================================== */
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';

  let icon = '<i class="fa-solid fa-circle-info" style="color:var(--neon-cyan);"></i>';
  if (type === 'success') icon = '<i class="fa-solid fa-circle-check" style="color:var(--neon-emerald);"></i>';
  if (type === 'error') icon = '<i class="fa-solid fa-triangle-exclamation" style="color:var(--neon-red);"></i>';

  toast.innerHTML = `${icon} <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

/* ==========================================================================
   9. Lightweight Canvas Confetti Engine
   ========================================================================== */
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = [];
  const numberOfPieces = 120;
  const colors = ['#00f0ff', '#6366f1', '#ff007f', '#00ff88', '#ffb700', '#ffffff'];

  for (let i = 0; i < numberOfPieces; i++) {
    pieces.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 18,
      vy: (Math.random() - 0.8) * 18,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      vRotation: (Math.random() - 0.5) * 10,
      opacity: 1
    });
  }

  let animationFrame;
  function updateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    pieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.35;
      p.rotation += p.vRotation;
      p.opacity -= 0.012;

      if (p.opacity > 0) {
        alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(p.opacity, 0);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      }
    });

    if (alive) {
      animationFrame = requestAnimationFrame(updateConfetti);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      cancelAnimationFrame(animationFrame);
    }
  }

  updateConfetti();
}
