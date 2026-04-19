document.addEventListener('DOMContentLoaded', function () {
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
if (window.scrollY > 50) {
header.classList.add('scrolled');
} else {
header.classList.remove('scrolled');
}
});
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const menuClose = document.getElementById('menuClose');
hamburger.addEventListener('click', () => {
mobileMenu.classList.add('open');
document.body.style.overflow = 'hidden';
});
function closeMenu() {
mobileMenu.classList.remove('open');
document.body.style.overflow = '';
}
menuClose.addEventListener('click', closeMenu);
document.querySelectorAll('.mobile-menu__link:not(.mobile-menu__tratamentos-toggle), .mobile-menu__sublink, .mobile-menu .btn')
.forEach(link => link.addEventListener('click', closeMenu));
const mainImg = document.getElementById('mainGalleryImg');
const thumbs = document.querySelectorAll('.gallery__thumb');
thumbs.forEach(thumb => {
thumb.addEventListener('click', () => {
thumbs.forEach(t => t.classList.remove('active'));
thumb.classList.add('active');
mainImg.style.opacity = '0';
setTimeout(() => {
mainImg.src = thumb.dataset.full;
mainImg.style.opacity = '1';
}, 200);
});
});
const contactForm = document.getElementById('contactForm');
if (contactForm) {
contactForm.addEventListener('submit', function (e) {
e.preventDefault();
const name = document.getElementById('name').value.trim();
const phone = document.getElementById('phone').value.trim();
const service = document.getElementById('service').value;
const message = document.getElementById('message').value.trim();
let text = 'Olá, vim pelo site e gostaria de agendar uma consulta!';
if (name) text += '%0ANome: ' + encodeURIComponent(name);
if (phone) text += '%0ATelefone: ' + encodeURIComponent(phone);
if (service) text += '%0AServiço: ' + encodeURIComponent(service);
if (message) text += '%0AMensagem: ' + encodeURIComponent(message);
window.open('https://wa.me/5511940734508?text=' + text, '_blank');
});
}
const aosElements = document.querySelectorAll('[data-aos]');
function checkAOS() {
const windowHeight = window.innerHeight;
aosElements.forEach(el => {
const rect = el.getBoundingClientRect();
const delay = parseInt(el.getAttribute('data-aos-delay') || 0);
if (rect.top < windowHeight - 60) {
setTimeout(() => {
el.classList.add('aos-animate');
}, delay);
}
});
}
checkAOS();
window.addEventListener('scroll', checkAOS, { passive: true });
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener('click', function (e) {
const target = document.querySelector(this.getAttribute('href'));
if (target) {
e.preventDefault();
const offsetTop = target.offsetTop - 80;
window.scrollTo({ top: offsetTop, behavior: 'smooth' });
}
});
});
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link');
function updateActiveNav() {
const scrollY = window.scrollY + 120;
sections.forEach(section => {
const top = section.offsetTop;
const height = section.offsetHeight;
const id = section.getAttribute('id');
const link = document.querySelector('.nav__link[href="#' + id + '"]');
if (link) {
if (scrollY >= top && scrollY < top + height) {
navLinks.forEach(l => l.style.color = '');
link.style.color = 'var(--blue-600)';
}
}
});
}
window.addEventListener('scroll', updateActiveNav, { passive: true });
if (mainImg) {
mainImg.style.transition = 'opacity 0.2s ease';
}
function animateCounter(el, target, duration) {
let start = 0;
const step = (timestamp) => {
if (!start) start = timestamp;
const progress = Math.min((timestamp - start) / duration, 1);
const value = Math.floor(progress * target);
el.textContent = value.toLocaleString('pt-BR') + (el.dataset.suffix || '');
if (progress < 1) requestAnimationFrame(step);
};
requestAnimationFrame(step);
}
const statsObserver = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if (entry.isIntersecting) {
const counters = entry.target.querySelectorAll('[data-count]');
counters.forEach(counter => {
const target = parseInt(counter.dataset.count);
animateCounter(counter, target, 1500);
});
statsObserver.unobserve(entry.target);
}
});
}, { threshold: 0.3 });
const heroStats = document.querySelector('.hero__stats');
if (heroStats) statsObserver.observe(heroStats);
});
(function () {
var toggle = document.getElementById('mobileDropToggle');
var sub    = document.getElementById('mobileSublinks');
var icon   = document.getElementById('mobileDropIcon');
if (toggle && sub) {
toggle.addEventListener('click', function (e) {
e.preventDefault();
e.stopPropagation();
var isOpen = sub.classList.toggle('open');
if (icon) icon.style.transform = isOpen ? 'rotate(180deg)' : 'rotate(0deg)';
});
}
var mobileMenu = document.getElementById('mobileMenu');
if (mobileMenu && toggle) {
var clone = toggle.cloneNode(true);
toggle.parentNode.replaceChild(clone, toggle);
clone.addEventListener('click', function (e) {
e.preventDefault();
e.stopPropagation();
var s = document.getElementById('mobileSublinks');
var ic = document.getElementById('mobileDropIcon');
if (s) {
var open = s.classList.toggle('open');
if (ic) ic.style.transform = open ? 'rotate(180deg)' : 'rotate(0deg)';
}
});
}
})();