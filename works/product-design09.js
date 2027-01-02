document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.10});document.querySelectorAll('.reveal').forEach(n=>io.observe(n));
const hero=document.querySelector('.hero-photo');window.addEventListener('scroll',()=>hero.style.setProperty('--scrollShift',Math.min(innerHeight,scrollY)*.10+'px'),{passive:true});
const colors=['blue','red','white'];const korean={blue:'블루',red:'레드',white:'화이트'};
function choose(product,color){if(!colors.includes(color)||!['shoe','bottle'].includes(product))return;const preview=document.getElementById(product+'Preview'),finish=document.getElementById('finish'+product[0].toUpperCase()+product.slice(1));[preview,finish].forEach(n=>{n.classList.remove(...colors);n.classList.add(color);n.setAttribute('aria-label',korean[color]+(product==='shoe'?' 러닝화':' 스포츠 물병'))});document.getElementById(product+'Name').textContent=color.toUpperCase();document.querySelectorAll('button[data-product="'+product+'"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.color===color)))}
document.querySelectorAll('button[data-product]').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.product,b.dataset.color)));
document.querySelectorAll('button[data-set]').forEach(b=>b.addEventListener('click',()=>{choose('shoe',b.dataset.set);choose('bottle',b.dataset.set)}));

// Preload product variants to prevent any transient image swap flicker.
['shoe','bottle'].forEach(p=>['blue','red','white'].forEach(c=>{const asset=new Image();asset.src='../assets/img/shopping/paceon/'+p+'-'+c+'.png'}));
