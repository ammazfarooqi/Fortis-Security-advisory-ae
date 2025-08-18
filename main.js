document.addEventListener("DOMContentLoaded", function () {
  const dropdownLinks = document.querySelectorAll(".nav-item.dropdown");

  dropdownLinks.forEach((dropdown) => {
    const icon = dropdown.querySelector(".toggle-icon");

    dropdown.addEventListener("show.bs.dropdown", function () {
      document.querySelectorAll(".toggle-icon").forEach((ic) => {
        ic.classList.remove("fa-minus");
        ic.classList.add("fa-plus");
      });
      icon.classList.remove("fa-plus");
      icon.classList.add("fa-minus");
    });

    dropdown.addEventListener("hide.bs.dropdown", function () {
      icon.classList.remove("fa-minus");
      icon.classList.add("fa-plus");
    });
  });
});

// hero js
document.addEventListener("DOMContentLoaded", () => {
  const dots = document.querySelectorAll(".ellipse .dot");
  let t = 0;
  function animateDots() {
    t += 0.02;
    dots.forEach((dot, i) => {
      const y = Math.sin(t + i) * 5;
      dot.style.transform = `translateY(${y}px)`;
    });
    requestAnimationFrame(animateDots);
  }
  animateDots();
});

// who we are js

// Animate Progress Bars
document.querySelectorAll('.progress-bar').forEach(bar => {
  let value = bar.getAttribute('data-value');
  setTimeout(() => {
    bar.style.width = value + '%';
  }, 500);
});

// Count-Up Animation
document.querySelectorAll('.stat-number').forEach(counter => {
  const target = +counter.getAttribute('data-target');
  let count = 0;
  const increment = target / 200;

  function updateCounter() {
    count += increment;
    if (count < target) {
      counter.textContent = Math.floor(count);
      requestAnimationFrame(updateCounter);
    } else {
      counter.textContent = target;
    }
  }
  updateCounter();
});


// Auto slide every 4 seconds
const carousel = new bootstrap.Carousel('#testimonialSlider', {
  interval: 4000,
  ride: 'carousel'
});

// Year
document.getElementById("year").textContent = new Date().getFullYear();

// Newsletter validation (simple)
const form = document.getElementById("newsletterForm");
const emailInput = document.getElementById("newsletterEmail");
const err = document.getElementById("newsletterError");
const ok = document.getElementById("newsletterSuccess");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  err.style.display = "none";
  ok.style.display = "none";

  const email = (emailInput.value || "").trim();
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

  if (!re.test(email)) {
    err.style.display = "block";
    return;
  }

  // Simulate success
  ok.style.display = "block";
  emailInput.value = "";
});

// Back-to-top
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backToTop.style.display = "flex";
  } else {
    backToTop.style.display = "none";
  }
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
// responsibilty js 
document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(".value-card");
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate__fadeInUp");
        }
      });
    },
    { threshold: 0.2 }
  );

  cards.forEach(card => observer.observe(card));
});
// leadership section js
document.addEventListener("DOMContentLoaded", () => {
  const leaders = document.querySelectorAll(".leader-row");
  const options = { threshold: 0.2 };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in");
      }
    });
  }, options);

  leaders.forEach(leader => observer.observe(leader));
});

// carere tabs js
  // Toggle Other Role field
  document.getElementById('role').addEventListener('change', function() {
    document.getElementById('otherRoleWrap').classList.toggle('d-none', this.value !== 'Other');
  });

  // Toggle Other Location field
  document.getElementById('living').addEventListener('change', function() {
    document.getElementById('otherLocationWrap').classList.toggle('d-none', this.value !== 'Others (Outside UAE)');
  });

  // Form validation
  (() => {
    'use strict';
    const forms = document.querySelectorAll('.needs-validation');
    Array.from(forms).forEach(form => {
      form.addEventListener('submit', e => {
        if (!form.checkValidity()) {
          e.preventDefault();
          e.stopPropagation();
        }
        form.classList.add('was-validated');
      }, false);
    });
  })();
  // fanincila page js
  // Counter-up for trust metrics
const counters = document.querySelectorAll('.fs-metric__num');
counters.forEach(el => {
  const target = +el.getAttribute('data-count');
  let curr = 0;
  const step = Math.max(1, Math.floor(target / 120));
  const tick = () => {
    curr += step;
    if (curr >= target) { el.textContent = target; return; }
    el.textContent = curr;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('is-visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fs-tile, .fs-cap, .fs-step__body, .fs-quote__card, .fs-acc').forEach(el => {
  el.classList.add('fs-reveal');
  observer.observe(el);
});

// security consutant
// Simple scroll animation
document.addEventListener("scroll", function() {
  const cards = document.querySelectorAll(".service-card");
  cards.forEach(card => {
    const cardPos = card.getBoundingClientRect().top;
    if (cardPos < window.innerHeight - 100) {
      card.classList.add("animate__fadeInUp");
    }
  });
});

// instuite
