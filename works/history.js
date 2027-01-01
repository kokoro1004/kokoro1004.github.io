
const v=document.querySelector('#film'),a=document.querySelector('#music'),b=document.querySelector('#play'),s=document.querySelector('#seek'),t=document.querySelector('#time'),status=document.querySelector('#status');
v.muted=true;let audioContext,mediaSource;
const fmt=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
function ready(){if(a.readyState>=1&&v.readyState>=1){s.max=Math.min(a.duration,v.duration);b.disabled=false;b.textContent='▶ 재생';}}
a.addEventListener('loadedmetadata',ready);v.addEventListener('loadedmetadata',ready);
for(const m of [a,v])m.addEventListener('error',()=>{status.textContent='음악 또는 영상 파일을 열 수 없습니다.';b.disabled=true;});
b.onclick=async()=>{try{if(a.paused){if(!audioContext && window.AudioContext){audioContext=new AudioContext();mediaSource=audioContext.createMediaElementSource(a);window.selectedVolume.connect(audioContext,mediaSource);}if(audioContext)await audioContext.resume();if(a.ended||a.currentTime>=s.max-.1){a.currentTime=0;v.currentTime=0;}v.currentTime=a.currentTime;await Promise.all([a.play(),v.play()]);}else{a.pause();v.pause();}}catch(e){a.pause();v.pause();status.textContent='재생 버튼을 다시 눌러주세요.';}};
a.addEventListener('play',()=>{b.textContent='❚❚ 일시정지';status.textContent='1951년, 전쟁의 기억';});a.addEventListener('pause',()=>{v.pause();b.textContent='▶ 재생';});
a.addEventListener('ended',()=>{v.pause();b.textContent='▶ 다시 재생';status.textContent='기억 속의 미소';});
s.oninput=()=>{if(Number.isFinite(a.duration)){a.currentTime=+s.value;v.currentTime=+s.value}};
a.addEventListener('timeupdate',()=>{if(Math.abs(v.currentTime-a.currentTime)>.25&&a.currentTime<v.duration)v.currentTime=a.currentTime;if(document.activeElement!==s)s.value=a.currentTime;t.textContent=fmt(a.currentTime)+' / 1:00'});
