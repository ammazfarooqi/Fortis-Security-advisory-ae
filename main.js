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
// Subtle float animation for ellipse dots + gentle parallax on mouse
// (function () {
//   const wrap = document.querySelector('.ellipse-wrap');
//   const ring = document.querySelector('.ellipse-ring');
//   const dots = document.querySelectorAll('.dot');

//   // Float dots
//   let t = 0;
//   function tick() {
//     t += 0.015;
//     dots.forEach((d, i) => {
//       const amp = i % 2 ? 6 : 10;
//       const y = Math.sin(t + i) * amp;
//       d.style.transform = `translateY(${y}px)`;
//     });
//     requestAnimationFrame(tick);
//   }
//   if (wrap) requestAnimationFrame(tick);

//   // Parallax on mouse (desktop)
//   if (wrap && window.matchMedia('(hover:hover)').matches) {
//     wrap.addEventListener('mousemove', (e) => {
//       const r = wrap.getBoundingClientRect();
//       const cx = (e.clientX - (r.left + r.width/2)) / r.width;
//       const cy = (e.clientY - (r.top + r.height/2)) / r.height;
//       ring.style.transform = `rotate(-12deg) translate(${cx*6}px, ${cy*6}px)`;
//     });
//     wrap.addEventListener('mouseleave', () => {
//       ring.style.transform = 'rotate(-12deg)';
//     });
//   }
// })();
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
