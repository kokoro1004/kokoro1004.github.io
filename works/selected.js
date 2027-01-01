// 작품 추가는 아래 배열에 항목을 추가하면 됩니다.
const works = [
 {id:"01",name:"새해 인사",src:"works/newyear.html",y:0},
 {id:"02",name:"크리스마스",src:"works/christmas.html",y:0},
 {id:"03",name:"겨울의 성으로",src:"works/winter.html",y:0},
 {id:"04",name:"기억 속의 미소",src:"works/history.html",y:0}
];
const frame=document.getElementById('workFrame'),list=document.getElementById('workList');
const workStorageKey='selected-main-work';
const choose=(i)=>{
 const work=works[i];if(!work)return;
 try{sessionStorage.setItem(workStorageKey,work.id)}catch(e){}
 if(frame.getAttribute('src')!==work.src){frame.src=work.src;frame.title=work.name;}
 frame.style.transform='translateY('+work.y+'px)';
 [...list.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
};
works.forEach((work,i)=>{
 const button=document.createElement('button');button.type='button';button.textContent=work.id+' '+work.name;button.dataset.umamiEvent=['main-01-newyear-select','main-02-christmas-select','main-03-winter-select','main-04-memory-select'][i];button.addEventListener('click',()=>choose(i));list.appendChild(button);
});
let initialWork=0;
try{const saved=sessionStorage.getItem(workStorageKey);const found=works.findIndex(work=>work.id===saved);if(found>=0)initialWork=found}catch(e){}
choose(initialWork);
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
