document.addEventListener('DOMContentLoaded', function () {
var header = document.getElementById('header');
if (header) {
window.addEventListener('scroll', function () {
header.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });
}
var hamburger  = document.getElementById('hamburger');
var mobileMenu = document.getElementById('mobileMenu');
var menuClose  = document.getElementById('menuClose');
function openMenu()  { if (mobileMenu) { mobileMenu.classList.add('open');    document.body.style.overflow = 'hidden'; } }
function closeMenu() { if (mobileMenu) { mobileMenu.classList.remove('open'); document.body.style.overflow = ''; } }
if (hamburger) hamburger.addEventListener('click', openMenu);
if (menuClose) menuClose.addEventListener('click', closeMenu);
var closeLinks = mobileMenu
? mobileMenu.querySelectorAll('.mobile-menu__link:not(.mobile-menu__tratamentos-toggle), .mobile-menu__sublink, .mobile-menu .btn')
: [];
closeLinks.forEach(function (el) { el.addEventListener('click', closeMenu); });
var dropToggle = document.getElementById('mobileDropToggle');
var dropSub    = document.getElementById('mobileSublinks');
var dropIcon   = document.getElementById('mobileDropIcon');
if (dropToggle && dropSub) {
dropToggle.addEventListener('click', function (e) {
e.preventDefault();
e.stopPropagation();
var isOpen = dropSub.classList.toggle('open');
if (dropIcon) dropIcon.style.transform = isOpen ? 'rotate(180deg)' : 'rotate(0deg)';
});
}
var faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(function (item) {
var btn    = item.querySelector('.faq-question');
var answer = item.querySelector('.faq-answer');
if (!btn || !answer) return;
answer.style.maxHeight  = '0';
answer.style.overflow   = 'hidden';
answer.style.transition = 'max-height .4s ease';
btn.addEventListener('click', function () {
var isActive = item.classList.contains('active');
faqItems.forEach(function (i) {
i.classList.remove('active');
var a  = i.querySelector('.faq-answer');
var b  = i.querySelector('.faq-question');
var ic = i.querySelector('.faq-icon');
if (a)  { a.style.maxHeight = '0'; }
if (b)  { b.setAttribute('aria-expanded', 'false'); }
if (ic) { ic.textContent = '+'; ic.style.transform = ''; ic.style.background = ''; ic.style.color = ''; }
});
if (!isActive) {
item.classList.add('active');
answer.style.maxHeight = answer.scrollHeight + 'px';
btn.setAttribute('aria-expanded', 'true');
var icon = btn.querySelector('.faq-icon');
if (icon) { icon.textContent = '−'; }
}
});
});
var aosEls = document.querySelectorAll('[data-aos]');
function checkAOS() {
var wh = window.innerHeight;
aosEls.forEach(function (el) {
if (el.getBoundingClientRect().top < wh - 60) el.classList.add('aos-animate');
});
}
checkAOS();
window.addEventListener('scroll', checkAOS, { passive: true });
document.querySelectorAll('a[href^="#"]').forEach(function (a) {
a.addEventListener('click', function (e) {
var t = document.querySelector(this.getAttribute('href'));
if (t) { e.preventDefault(); window.scrollTo({ top: t.offsetTop - 80, behavior: 'smooth' }); }
});
});
});