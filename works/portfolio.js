const dialog=document.getElementById('infoDialog');document.getElementById('infoButton').onclick=()=>dialog.showModal();
dialog.querySelector('.dialog-close').onclick=()=>dialog.close();
let timer;
async function copyEmail(){
 const address='humiomasuda@gmail.com';
 try{await navigator.clipboard.writeText(address)}catch(e){
  const el=document.createElement('textarea');el.value=address;el.style.position='fixed';el.style.opacity='0';document.body.append(el);el.select();const ok=document.execCommand('copy');el.remove();if(!ok){window.prompt('이메일 주소를 복사하세요.',address);return;}
 }
 const status=document.getElementById('copyStatus');status.hidden=false;clearTimeout(timer);timer=setTimeout(()=>status.hidden=true,2000);
}
document.getElementById('contactButton').onclick=copyEmail;document.getElementById('footerEmail').onclick=copyEmail;dialog.querySelector('.dialog-contact').onclick=copyEmail;
const musicFrame=document.getElementById('musicFrame'),musicView=document.querySelector('.music-view'),tracks=[{name:'기억해야 할 사람들',src:'works/memorial.html?v=frame2'},{name:'London Golden Hour',src:'works/london.html?v=frame2'},{name:'Golden Skies',src:'works/golden-skies.html?v=frame2'}],trackButtons=[...document.querySelectorAll('.music-choice')],tabs=[...document.querySelectorAll('[role="tab"]')];let selectedTrack=0,frameObserver,activeTab='video';
function saveLocation(){const hash=activeTab==='music'?'music-'+(selectedTrack+1):activeTab;try{if(location.hash!=='#'+hash)history.replaceState(null,'',location.pathname+location.search+'#'+hash)}catch(e){}}
function fitFrameWidth(){const w=musicView.clientWidth;if(w>0){musicFrame.style.width=w+'px';musicFrame.setAttribute('width',String(w));}}
function closeMusic(){if(frameObserver){frameObserver.disconnect();frameObserver=null}musicFrame.src='about:blank'}
function loadTrack(i,save=true){i=Math.max(0,Math.min(tracks.length-1,Number(i)||0));selectedTrack=i;trackButtons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));fitFrameWidth();if(musicFrame.getAttribute('src')!==tracks[i].src){musicFrame.title=tracks[i].name;musicFrame.src=tracks[i].src}if(save&&activeTab==='music')saveLocation()}
trackButtons.forEach((b,i)=>b.addEventListener('click',()=>loadTrack(i)));
function fitFrameHeight(){try{if(musicFrame.getAttribute('src')==='about:blank')return;const d=musicFrame.contentDocument,m=d?.querySelector('main');if(!m)return;const b=musicFrame.contentWindow.getComputedStyle(d.body),h=Math.max(m.getBoundingClientRect().height,m.scrollHeight)+parseFloat(b.paddingTop||0)+parseFloat(b.paddingBottom||0)+12;musicFrame.style.height=Math.max(200,Math.ceil(h))+'px'}catch(e){}}
musicFrame.addEventListener('load',()=>{if(frameObserver){frameObserver.disconnect();frameObserver=null}if(musicFrame.getAttribute('src')==='about:blank')return;fitFrameWidth();try{const d=musicFrame.contentDocument,m=d?.querySelector('main');if(!m)return;d.documentElement.style.maxWidth='100%';d.documentElement.style.overflowX='hidden';fitFrameHeight();if(typeof ResizeObserver!=='undefined'){frameObserver=new ResizeObserver(fitFrameHeight);frameObserver.observe(m)}requestAnimationFrame(fitFrameHeight);setTimeout(fitFrameHeight,250)}catch(e){}});
window.addEventListener('resize',()=>{fitFrameWidth();requestAnimationFrame(fitFrameHeight)});
if(typeof ResizeObserver!=='undefined'){new ResizeObserver(()=>{fitFrameWidth();requestAnimationFrame(fitFrameHeight)}).observe(musicView)}
function selectTab(t,save=true){activeTab=t.id.replace('tab-','');for(const button of tabs){const active=button===t;button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;document.getElementById(button.getAttribute('aria-controls')).hidden=!active}if(activeTab==='music')loadTrack(selectedTrack,false);else closeMusic();if(save)saveLocation()}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>selectTab(t));t.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const n=tabs[(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length];selectTab(n);n.focus()}})});
function restoreTab(){const hash=location.hash.slice(1),m=/^music-(1|2|3)$/.exec(hash);if(m){selectedTrack=Number(m[1])-1;selectTab(document.getElementById('tab-music'),false)}else if(hash==='music')selectTab(document.getElementById('tab-music'),false);else if(hash==='product')selectTab(document.getElementById('tab-product'),false);else selectTab(document.getElementById('tab-video'),false)}
restoreTab();window.addEventListener('hashchange',restoreTab);
document.getElementById("portfolioTop").addEventListener("click",e=>{e.preventDefault();window.scrollTo({top:0,behavior:"instant"});});
// Dormant event forwarding. No external tracker runs until a site owner configures one.
window.addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==musicFrame.contentWindow||e.data?.type!=='selected-music-play')return;const known=['music-01-memorial-play','music-02-london-play','music-03-golden-skies-play'];if(known.includes(e.data.event)&&window.umami&&typeof window.umami.track==='function')window.umami.track(e.data.event);});
