document.documentElement.classList.add('js');
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(n=>observer.observe(n));
const hero=document.querySelector('.hero-art'),light=document.querySelector('.light'),range=document.querySelector('#brightness'),level=document.querySelector('#level'),modeLabel=document.querySelector('#modeLabel');
window.addEventListener('scroll',()=>{hero.style.setProperty('--lift',Math.min(window.scrollY,innerHeight)*.10+'px')},{passive:true});
function applyBrightness(){const v=Number(range.value);light.style.setProperty('--glow',v/100);level.value=v+'%';level.textContent=v+'%'}
range.addEventListener('input',applyBrightness);
const modes={morning:['MORNING LIGHT',70],evening:['EVENING LIGHT',85],night:['NIGHT LIGHT',60]};
document.querySelectorAll('.controls button').forEach(btn=>btn.addEventListener('click',()=>{const mode=btn.dataset.mode;light.classList.remove(...Object.keys(modes));light.classList.add(mode);document.querySelectorAll('.controls button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));modeLabel.textContent=modes[mode][0];range.value=modes[mode][1];applyBrightness()}));applyBrightness();
