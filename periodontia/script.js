document.addEventListener('DOMContentLoaded', () => {
const hamburger   = document.getElementById('hamburger');
const mobileMenu  = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');
const overlay     = document.getElementById('mobileOverlay');
const mobileLinks = document.querySelectorAll('.mobile-nav a');
function openMenu()  {
mobileMenu.classList.add('active');
overlay.classList.add('active');
document.body.style.overflow = 'hidden';
}
function closeMenu() {
mobileMenu.classList.remove('active');
overlay.classList.remove('active');
document.body.style.overflow = '';
}
hamburger?.addEventListener('click', openMenu);
mobileClose?.addEventListener('click', closeMenu);
overlay?.addEventListener('click', closeMenu);
mobileLinks.forEach(l => l.addEventListener('click', closeMenu));
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
if (window.scrollY > 50) {
header?.classList.add('scrolled');
} else {
header?.classList.remove('scrolled');
}
}, { passive: true });
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
const btn    = item.querySelector('.faq-question');
const answer = item.querySelector('.faq-answer');
btn?.addEventListener('click', () => {
const isActive = item.classList.contains('active');
faqItems.forEach(i => {
i.classList.remove('active');
const a = i.querySelector('.faq-answer');
const b = i.querySelector('.faq-question');
if (a) a.style.maxHeight = '0';
if (b) b.setAttribute('aria-expanded', 'false');
});
if (!isActive) {
item.classList.add('active');
answer.style.maxHeight = answer.scrollHeight + 'px';
btn.setAttribute('aria-expanded', 'true');
}
});
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener('click', e => {
const target = document.querySelector(anchor.getAttribute('href'));
if (target) {
e.preventDefault();
const headerH = header ? header.offsetHeight : 0;
const top = target.getBoundingClientRect().top + window.scrollY - headerH - 20;
window.scrollTo({ top, behavior: 'smooth' });
}
});
});
const animateEls = document.querySelectorAll(
'.benefit-card, .type-card, .step, .testimonial-card, .differential-card, .faq-item, .before-after-card'
);
const observer = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.style.opacity  = '1';
entry.target.style.transform = 'translateY(0)';
observer.unobserve(entry.target);
}
});
}, { threshold: 0.1 });
animateEls.forEach((el, i) => {
el.style.opacity   = '0';
el.style.transform = 'translateY(24px)';
el.style.transition = `opacity .5s ease ${i * 0.07}s, transform .5s ease ${i * 0.07}s`;
observer.observe(el);
});
});
(function(){
var header = document.getElementById('header');
if(header){
window.addEventListener('scroll', function(){
header.classList.toggle('scrolled', window.scrollY > 10);
});
}
var ham  = document.getElementById('hamburger');
var menu = document.getElementById('mobileMenu');
var cls  = document.getElementById('menuClose');
if(ham && menu){
ham.addEventListener('click', function(){ menu.classList.add('open'); });
if(cls) cls.addEventListener('click', function(){ menu.classList.remove('open'); });
}
var btn = document.getElementById('mobileDropToggle');
var sub = document.getElementById('mobileSublinks');
var ico = document.getElementById('mobileDropIcon');
if(btn && sub){
btn.addEventListener('click', function(){
sub.classList.toggle('open');
if(ico) ico.style.transform = sub.classList.contains('open') ? 'rotate(180deg)' : '';
});
}
})();