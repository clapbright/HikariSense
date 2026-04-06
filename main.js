/* ============================================================
   CLAP BRIGHT V2 — MAIN JAVASCRIPT
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ──────────────────────────────────────────
  // NAVBAR - Scroll effect & active link
  // ──────────────────────────────────────────
  const nav = document.getElementById('mainNav');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

  function updateNav() {
    const scrollY = window.scrollY;

    // Add scrolled class
    if (scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    // Active link highlighting
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (scrollY >= sectionTop) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href && href === '#' + currentSection) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  // ──────────────────────────────────────────
  // AOS - Animate On Scroll
  // ──────────────────────────────────────────
  const aosElements = document.querySelectorAll('[data-aos]');

  const aosObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.getAttribute('data-aos-delay') || 0;

        setTimeout(() => {
          el.classList.add('animated');
        }, parseInt(delay));

        aosObserver.unobserve(el);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  aosElements.forEach(el => {
    aosObserver.observe(el);
  });

  // ──────────────────────────────────────────
  // BACK TO TOP BUTTON
  // ──────────────────────────────────────────
  const backToTopBtn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

// ──────────────────────────────────────────
// CONTACT FORM - EMAILJS SUBMISSION
// ──────────────────────────────────────────

const EMAILJS_CONFIG = {
  PUBLIC_KEY: "0Jbc4stJcMTV_KwE7",
  SERVICE_ID: "service_danv7vs",
  TEMPLATE_ID: "template_a5bxgj6"
};

emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);

const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");

if (contactForm) {

  contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    submitBtn.disabled = true;
    submitBtn.innerHTML =
      '<span class="spinner-border spinner-border-sm me-2"></span>Mengirim...';
      console.log(new FormData(contactForm));
      
    emailjs.sendForm(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID,
      contactForm
    )
    .then(() => {

      contactForm.reset();

      if (formSuccess) {
        formSuccess.classList.remove("d-none");
      }

      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;

      setTimeout(() => {
        if (formSuccess) {
          formSuccess.classList.add("d-none");
        }
      }, 5000);

    })
    .catch((error) => {

      console.error("EmailJS Error:", error);
      alert("Gagal mengirim pesan. Coba lagi.");

      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;

    });

  });

}

  // ──────────────────────────────────────────
  // SMOOTH SCROLL for anchor links
  // ──────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Close mobile menu if open
        const navCollapse = document.getElementById('navMenu');
        if (navCollapse && navCollapse.classList.contains('show')) {
          const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
          if (bsCollapse) bsCollapse.hide();
        }
      }
    });
  });

  // ──────────────────────────────────────────
  // COUNTER ANIMATION - Hero stats
  // ──────────────────────────────────────────
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        statObserver.disconnect();
      }
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) statObserver.observe(heroStats);

  function animateCounters() {
    const statValues = document.querySelectorAll('.stat-box h3');
    statValues.forEach((stat, index) => {
      stat.style.opacity = '0';
      setTimeout(() => {
        stat.style.transition = 'opacity 0.5s ease';
        stat.style.opacity = '1';
      }, index * 200);
    });
  }

  // ──────────────────────────────────────────
  // TIMELINE ANIMATION
  // ──────────────────────────────────────────
  const timelineItems = document.querySelectorAll('.timeline-item');

  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '0';
        entry.target.style.transform = 'translateX(-20px)';
        
        const index = Array.from(timelineItems).indexOf(entry.target);
        setTimeout(() => {
          entry.target.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateX(0)';
        }, index * 150);

        timelineObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  timelineItems.forEach(item => {
    timelineObserver.observe(item);
  });

  // ──────────────────────────────────────────
  // VIDEO LAZY LOAD
  // ──────────────────────────────────────────
  const videoSection = document.querySelector('.section-demo');
  const videoIframe = document.querySelector('.video-wrapper iframe');

  if (videoSection && videoIframe) {
    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const src = videoIframe.getAttribute('src');
          if (src) {
            videoIframe.setAttribute('src', src);
          }
          videoObserver.disconnect();
        }
      });
    }, { threshold: 0.2 });

    videoObserver.observe(videoSection);
  }

  // ──────────────────────────────────────────
  // FEATURE CARDS STAGGER ANIMATION
  // ──────────────────────────────────────────
  const featureCards = document.querySelectorAll('.feature-card');

  const featureObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 100);
        featureObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  featureCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    featureObserver.observe(card);
  });

  // ──────────────────────────────────────────
  // SERVICE CARDS HOVER EFFECT
  // ──────────────────────────────────────────
  const serviceCards = document.querySelectorAll('.service-card');

  serviceCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      serviceCards.forEach(c => c.style.opacity = '0.5');
      card.style.opacity = '1';
    });

    card.addEventListener('mouseleave', () => {
      serviceCards.forEach(c => c.style.opacity = '1');
    });
  });

  // ──────────────────────────────────────────
  // PERFORMANCE OPTIMIZATION
  // ──────────────────────────────────────────
  // Lazy load images
  const images = document.querySelectorAll('img[data-src]');
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach(img => imageObserver.observe(img));

  // ──────────────────────────────────────────
  // CONSOLE MESSAGE
  // ──────────────────────────────────────────
  console.log(
    '%c💡 Clap Bright %cv2.0',
    'color: #3B82F6; font-size: 18px; font-weight: bold;',
    'color: #10B981; font-size: 14px;'
  );
  console.log('%cSmart Light, Smarter Living', 'color: #6B7280; font-size: 12px;');

});

/* ──────────────────────────────────────────
   DOWNLOAD HANDLER (Global Function)
────────────────────────────────────────── */
function handleDownload(filename) {
  // In production, replace with actual PDF paths
  // e.g., window.location.href = `/assets/ebooks/${filename}`;

  const toast = document.createElement('div');
  toast.className = 'position-fixed bottom-0 end-0 p-3';
  toast.style.zIndex = '9999';
  toast.innerHTML = `
    <div class="toast show" role="alert">
      <div class="toast-header">
        <i class="bi bi-download me-2 text-primary"></i>
        <strong class="me-auto">Download</strong>
        <button type="button" class="btn-close" onclick="this.parentElement.parentElement.remove()"></button>
      </div>
      <div class="toast-body">
        Mengunduh ${filename}...<br/>
        <small class="text-muted">(Demo Mode - File tidak tersedia)</small>
      </div>
    </div>
  `;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 4000);

  return false;
}
