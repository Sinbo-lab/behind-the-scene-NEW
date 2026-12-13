
const loader=document.getElementById('loader'),nav=document.getElementById('nav'),burger=document.getElementById('burger');
// opening animation plays once per visit
setTimeout(()=>{loader.classList.add('done');try{sessionStorage.setItem('seen','1')}catch(e){}},3200);
const solid=()=>nav.classList.toggle('solid',scrollY>40);addEventListener('scroll',solid,{passive:true});solid();
burger.onclick=()=>burger.setAttribute('aria-expanded',nav.classList.toggle('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.r').forEach(el=>io.observe(el));
const fs=document.querySelectorAll('.filters button');
fs.forEach(b=>b.onclick=()=>{fs.forEach(x=>x.classList.toggle('on',x===b));
document.querySelectorAll('[data-c]').forEach(t=>t.hidden=b.dataset.f!=='all'&&t.dataset.c!==b.dataset.f)});
if(fs.length)fs[0].classList.add('on');
