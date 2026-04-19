document.addEventListener('DOMContentLoaded', function() {
const phoneInput = document.getElementById('telefone');
if (phoneInput) {
phoneInput.addEventListener('input', function(e) {
let v = e.target.value.replace(/\D/g, '').substring(0, 11);
if (v.length > 6) {
v = '(' + v.substring(0,2) + ') ' + v.substring(2,7) + '-' + v.substring(7);
} else if (v.length > 2) {
v = '(' + v.substring(0,2) + ') ' + v.substring(2);
} else if (v.length > 0) {
v = '(' + v;
}
e.target.value = v;
});
}
const form = document.getElementById('contactForm');
const successMsg = document.getElementById('formSuccess');
const submitBtn = document.getElementById('submitBtn');
if (!form) return;
function validateField(field) {
const parent = field.closest('.form-field');
let isValid = true;
if (field.type === 'email') {
isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
} else {
isValid = field.value.trim().length > 1;
}
parent.classList.toggle('error', !isValid);
parent.classList.toggle('success', isValid && field.value.trim().length > 0);
return isValid;
}
form.querySelectorAll('input, textarea').forEach(function(field) {
field.addEventListener('blur', function() {
if (field.value.trim()) validateField(field);
});
field.addEventListener('input', function() {
const parent = field.closest('.form-field');
if (parent.classList.contains('error')) validateField(field);
});
});
form.addEventListener('submit', function(e) {
e.preventDefault();
let allValid = true;
form.querySelectorAll('[required]').forEach(function(field) {
if (!validateField(field)) allValid = false;
});
if (!allValid) return;
submitBtn.disabled = true;
submitBtn.innerHTML = '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" style="animation:spin 0.8s linear infinite"><path d="M21 12a9 9 0 11-9-9"/></svg> Enviando...';
setTimeout(function() {
submitBtn.disabled = false;
submitBtn.innerHTML = '<svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg> Agendar Consulta';
successMsg.classList.add('show');
form.reset();
form.querySelectorAll('.form-field').forEach(function(f){ f.classList.remove('success','error'); });
setTimeout(function(){ successMsg.classList.remove('show'); }, 6000);
}, 1600);
});
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('mainNav');
if (hamburger && nav) {
hamburger.addEventListener('click', function() {
const open = nav.style.display === 'flex';
nav.style.display = open ? 'none' : 'flex';
nav.style.flexDirection = 'column';
nav.style.position = 'absolute';
nav.style.top = '68px';
nav.style.left = '0';
nav.style.right = '0';
nav.style.background = 'white';
nav.style.padding = '16px 24px';
nav.style.borderBottom = '1px solid #e2e8f0';
nav.style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)';
nav.style.zIndex = '99';
});
}
});
const style = document.createElement('style');
style.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
document.head.appendChild(style);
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