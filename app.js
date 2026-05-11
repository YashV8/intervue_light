// ── Navbar scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// ── Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(el => {
    if (el.isIntersecting) {
      el.target.classList.add('visible');
      // Animate children
      el.target.querySelectorAll('.reveal-child').forEach(c => c.classList.add('visible'));
      // Animate score bars when AI panel is visible
      if (el.target.classList.contains('hero')) {
        setTimeout(() => {
          document.querySelector('.interview-ui')?.classList.add('bars-animated');
        }, 1000);
      }
      observer.unobserve(el.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Trigger hero bars animation on load
setTimeout(() => {
  document.querySelector('.interview-ui')?.classList.add('bars-animated');
}, 1200);

// ── Count-up for hero stats
function countUp(el) {
  const target = parseFloat(el.dataset.target);
  const isDecimal = el.hasAttribute('data-decimal');
  const duration = 1800;
  const step = 16;
  const increments = duration / step;
  let current = 0;
  const timer = setInterval(() => {
    current += target / increments;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
  }, step);
}

// Count-up for hero stats on page load
setTimeout(() => {
  document.querySelectorAll('.stat-num').forEach(countUp);
}, 600);

// Count-up for metric numbers on scroll
const metricObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.metric-num').forEach(countUp);
      metricObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });

const metricsSection = document.querySelector('.metrics-section');
if (metricsSection) metricObserver.observe(metricsSection);

// ── Mini sparkline charts
function drawSparkline(canvasId, color, trend) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  const points = trend || [20, 35, 28, 45, 40, 55, 50, 68, 62, 80];
  const max = Math.max(...points), min = Math.min(...points);
  const scaleX = w / (points.length - 1);
  const scaleY = (h - 8) / (max - min);

  // gradient fill
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, color + '30');
  grad.addColorStop(1, color + '00');

  ctx.beginPath();
  points.forEach((p, i) => {
    const x = i * scaleX;
    const y = h - ((p - min) * scaleY) - 4;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke();

  // fill area
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();
}

const chartObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      drawSparkline('chart1', '#6c47ff', [30,40,35,55,48,65,60,72,68,85]);
      drawSparkline('chart2', '#6c47ff', [10,15,12,20,22,18,28,25,32,35]);
      drawSparkline('chart3', '#6c47ff', [60,65,70,68,75,78,80,82,88,90]);
      drawSparkline('chart4', '#6c47ff', [20,28,25,35,30,42,38,48,55,60]);
      chartObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

if (metricsSection) chartObserver.observe(metricsSection);

// ── Hover shimmer on feature cards
document.querySelectorAll('.feature-card, .testi-card, .metric-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(108,71,255,0.03) 0%, white 60%)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.background = '';
  });
});

// ── Smooth navbar active state
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function(e) {
    document.querySelectorAll('.nav-links a').forEach(l => l.style.color = '');
  });
});
