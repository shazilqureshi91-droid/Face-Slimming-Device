document.querySelectorAll('.cta-btn').forEach(btn=>{
btn.addEventListener('mouseenter',()=>{
btn.style.boxShadow='0 12px 24px rgba(0,0,0,0.18)';
});

btn.addEventListener('mouseleave',()=>{
btn.style.boxShadow='none';
});
});