document.addEventListener('DOMContentLoaded', function () {
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
header.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const menuClose = document.getElementById('menuClose');
hamburger.addEventListener('click', () => { mobileMenu.classList.add('open'); document.body.style.overflow = 'hidden'; });
function closeMenu() { mobileMenu.classList.remove('open'); document.body.style.overflow = ''; }
menuClose.addEventListener('click', closeMenu);
document.querySelectorAll('.mobile-menu__link, .mobile-menu .btn').forEach(l => l.addEventListener('click', closeMenu));
const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
const featuredImg = document.getElementById('featuredImg');
const featuredLabel = document.getElementById('featuredLabel');
galleryItems.forEach((item, idx) => {
item.addEventListener('click', () => {
featuredImg.style.opacity = '0';
setTimeout(() => {
featuredImg.src = item.dataset.full;
featuredImg.alt = item.querySelector('img').alt;
featuredLabel.innerHTML = item.dataset.label;
featuredImg.style.opacity = '1';
}, 200);
galleryItems.forEach(i => i.classList.remove('active'));
item.classList.add('active');
});
item.querySelector('.gallery-item__overlay').addEventListener('click', (e) => {
e.stopPropagation();
openLightbox(idx);
});
});
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
btn.addEventListener('click', () => {
filterBtns.forEach(b => b.classList.remove('active'));
btn.classList.add('active');
const filter = btn.dataset.filter;
galleryItems.forEach(item => {
if (filter === 'all' || item.dataset.filter === filter) {
item.classList.remove('hidden');
} else {
item.classList.add('hidden');
}
});
});
});
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
let currentLightboxIdx = 0;
let visibleItems = [];
function openLightbox(idx) {
visibleItems = galleryItems.filter(i => !i.classList.contains('hidden'));
currentLightboxIdx = visibleItems.indexOf(galleryItems[idx]);
if (currentLightboxIdx < 0) currentLightboxIdx = 0;
updateLightbox();
lightbox.classList.add('open');
document.body.style.overflow = 'hidden';
}
function closeLightbox() {
lightbox.classList.remove('open');
document.body.style.overflow = '';
}
function updateLightbox() {
const item = visibleItems[currentLightboxIdx];
if (!item) return;
lightboxImg.src = item.dataset.full;
lightboxImg.alt = item.querySelector('img').alt;
lightboxCaption.innerHTML = item.dataset.label;
}
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
lightboxPrev.addEventListener('click', () => { currentLightboxIdx = (currentLightboxIdx - 1 + visibleItems.length) % visibleItems.length; updateLightbox(); });
lightboxNext.addEventListener('click', () => { currentLightboxIdx = (currentLightboxIdx + 1) % visibleItems.length; updateLightbox(); });
document.addEventListener('keydown', (e) => {
if (!lightbox.classList.contains('open')) return;
if (e.key === 'Escape') closeLightbox();
if (e.key === 'ArrowLeft') { currentLightboxIdx = (currentLightboxIdx - 1 + visibleItems.length) % visibleItems.length; updateLightbox(); }
if (e.key === 'ArrowRight') { currentLightboxIdx = (currentLightboxIdx + 1) % visibleItems.length; updateLightbox(); }
});
if (featuredImg) featuredImg.style.transition = 'opacity 0.25s ease';
const aosEls = document.querySelectorAll('[data-aos]');
function checkAOS() {
const wh = window.innerHeight;
aosEls.forEach(el => {
const delay = parseInt(el.getAttribute('data-aos-delay') || 0);
if (el.getBoundingClientRect().top < wh - 60) {
setTimeout(() => el.classList.add('aos-animate'), delay);
}
});
}
checkAOS();
window.addEventListener('scroll', checkAOS, { passive: true });
document.querySelectorAll('a[href^="#"]').forEach(a => {
a.addEventListener('click', function (e) {
const target = document.querySelector(this.getAttribute('href'));
if (target) {
e.preventDefault();
window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
}
});
});
document.querySelectorAll('.site-node--main, .site-node--sub').forEach(node => {
node.addEventListener('mouseenter', function () {
this.style.transition = 'all 0.2s ease';
});
});
const pills = document.querySelectorAll('.stat-pill');
pills.forEach((pill, i) => {
pill.style.opacity = '0';
pill.style.transform = 'translateY(12px)';
setTimeout(() => {
pill.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
pill.style.opacity = '1';
pill.style.transform = 'translateY(0)';
}, 300 + i * 100);
});
});
(function(){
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