// ── Cursor ─────────────────────────────────────────────────
var cursor    = document.createElement('div');
cursor.className = 'cursor';
var cursorRing   = document.createElement('div');
cursorRing.className = 'cursor-ring';
document.body.appendChild(cursor);
document.body.appendChild(cursorRing);

var mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

document.addEventListener('mousemove', function(e) {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = (mouseX - 7)  + 'px';
  cursor.style.top  = (mouseY - 7)  + 'px';
});

function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = (ringX - 20) + 'px';
  cursorRing.style.top  = (ringY - 20) + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

// ── Hamburger ──────────────────────────────────────────────
var hamburger  = document.getElementById('hamburger');
var mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', function() {
  mobileMenu.classList.toggle('open');
});
function closeMenu() {
  mobileMenu.classList.remove('open');
}

// ── Scroll Reveal ──────────────────────────────────────────
var revealTargets = document.querySelectorAll(
  '.section > .container > *, .about-card, .cert-card, .tl-card, .contact-card, .project-card, .skill-item, .languages-box, .fun-fact'
);
for (var j = 0; j < revealTargets.length; j++) {
  revealTargets[j].classList.add('reveal');
}
var revealObserver = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry, idx) {
    if (entry.isIntersecting) {
      (function(el, delay) {
        setTimeout(function() { el.classList.add('visible'); }, delay * 60);
      })(entry.target, idx);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(function(el) {
  revealObserver.observe(el);
});

// ── Skill Bars ─────────────────────────────────────────────
var skillsDone = false;
var skillObserver = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting && !skillsDone) {
      skillsDone = true;
      var fills = document.querySelectorAll('.skill-fill');
      fills.forEach(function(fill) {
        fill.style.width = fill.getAttribute('data-width') + '%';
      });
    }
  });
}, { threshold: 0.05 });
var skillsSection = document.getElementById('skills');
if (skillsSection) { skillObserver.observe(skillsSection); }

// ── Active Nav ─────────────────────────────────────────────
var sections = document.querySelectorAll('section[id]');
var navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', function() {
  var current = '';
  sections.forEach(function(s) {
    if (window.scrollY >= s.offsetTop - 100) { current = s.id; }
  });
  navLinks.forEach(function(link) {
    link.style.color = (link.getAttribute('href') === '#' + current) ? '#fff' : '';
  });
});