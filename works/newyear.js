(() => {
 const v=document.querySelector('#music'), play=document.querySelector('#play'),
 sound=document.querySelector('#sound'), status=document.querySelector('#status');
 let autoAttempted=false;
 v.loop=false;
 function update(){
  const ended=v.ended;
  play.textContent=ended?'▶ 다시 재생':v.paused?'▶ 재생':'❚❚ 일시정지';
  sound.hidden=!v.muted || ended;
  sound.setAttribute('aria-pressed',String(!v.muted));
  status.textContent=ended?'새해 인사 · 재생 완료':v.paused?'재생 버튼을 눌러주세요':v.muted?'무음 재생 중 · 소리 켜기 가능':'새해 인사 · 재생 중';
 }
 async function autoplay(){
  if(autoAttempted)return;
  autoAttempted=true;
  try {await v.play();}
  catch {try{v.muted=true;await v.play();}catch{}}
  update();
 }
 play.addEventListener('click',async()=>{
   if(!v.paused&&!v.ended){v.pause();update();return;}
   if(v.ended)v.currentTime=0;
   v.muted=false;
   try{await v.play();}catch{status.textContent='재생 버튼을 다시 눌러주세요.';}
   update();
 });
 sound.addEventListener('click',async()=>{
   v.muted=false;
   if(v.paused){try{await v.play();}catch{}}
   // The greeting is meaningful with sound: restart when explicitly unmuted.
   v.currentTime=0;update();
 });
 for(const event of ['play','pause','ended','volumechange'])v.addEventListener(event,update);
 v.addEventListener('error',()=>{status.textContent='영상 파일을 불러오지 못했습니다.';play.disabled=true;});
 autoplay();
 update();
})();
