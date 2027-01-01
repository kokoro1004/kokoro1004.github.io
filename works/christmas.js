
const audio=document.querySelector('#music'),button=document.querySelector('#play'),status=document.querySelector('#status'),meter=document.querySelector('#load'),canvas=document.querySelector('#ring'),ctx=canvas.getContext('2d'),volume=document.querySelector('#volume');let ac,analyser,source,data,ready=false;
audio.src="../music/__2026-12-09T173645.mp3";
function updateBuffer(){if(audio.duration&&audio.buffered.length){meter.value=Math.min(100,100*audio.buffered.end(audio.buffered.length-1)/audio.duration)}}
function loaded(){if(ready)return;ready=true;button.disabled=false;button.textContent='▶ 음악 재생';status.textContent='음악 준비 완료';meter.value=100}
audio.addEventListener('progress',updateBuffer);audio.addEventListener('canplay',loaded);audio.addEventListener('canplaythrough',loaded);audio.addEventListener('error',()=>{status.textContent='음악을 불러오지 못했습니다';button.disabled=true});

button.onclick=async()=>{try{if(!ac){ac=new AudioContext();analyser=ac.createAnalyser();analyser.fftSize=1024;analyser.minDecibels=-72;analyser.maxDecibels=-12;analyser.smoothingTimeConstant=.40;source=ac.createMediaElementSource(audio);source.connect(analyser);window.selectedVolume.connect(ac,analyser);data=new Uint8Array(analyser.frequencyBinCount);}if(audio.paused){await ac.resume();await audio.play();button.textContent='❚❚ 잠시 멈춤';status.textContent='음악 재생 중';}else{audio.pause();button.textContent='▶ 음악 재생';status.textContent='일시 정지';}}catch(e){status.textContent='다시 재생 버튼을 눌러주세요';console.error(e)}};
let pulse=0,fastBass=0,avgBass=0,lastBurst=-1e9,impact=0,rmsSlow=.02,timeWave=new Float32Array(1024);const bursts=[];
const stars=Array.from({length:110},(_,i)=>({a:Math.random()*Math.PI*2,d:.1+Math.random()*.8,s:.1+Math.random()*.8,phase:Math.random()*6.28}));
function draw(t){
 const w=canvas.width,h=canvas.height,R=w*.345,sec=t/1000;
 ctx.clearRect(0,0,w,h);const playing=analyser&&!audio.paused;
 if(playing)analyser.getByteFrequencyData(data);
 let energy=playing?Array.from(data.slice(0,36)).reduce((a,b)=>a+b,0)/(36*255):.08+.04*Math.sin(sec*2);
 pulse=.88*pulse+.12*energy;
 if(playing){
  analyser.getFloatTimeDomainData(timeWave);
  let rms=Math.sqrt(timeWave.reduce((n,v)=>n+v*v,0)/timeWave.length);
  rmsSlow=.985*rmsSlow+.015*rms;
  let rise=Math.max(0,(rms-rmsSlow)/(rmsSlow+.015));
  impact=Math.max(impact*.92,Math.min(1,rise*1.8));
  let bass=0;for(let k=1;k<22;k++)bass+=data[k]/255;bass/=21;
  fastBass=.50*fastBass+.50*bass;avgBass=.98*avgBass+.02*bass;
  if((((fastBass>avgBass+.035&&fastBass>.13)||impact>.34)||(fastBass>.66&&t-lastBurst>760))&&t-lastBurst>360){
   lastBurst=t;bursts.push({start:t,strength:Math.min(1,.55+fastBass),seed:Math.random()*6.283});
  }
 }
 while(bursts.length&&t-bursts[0].start>1150)bursts.shift();
 ctx.save();ctx.translate(w/2,h/2);
 // Limit the energetic graphics to the inside of a single circular visualizer.
 ctx.beginPath();ctx.arc(0,0,R,0,Math.PI*2);ctx.clip();
 let glow=ctx.createRadialGradient(0,0,R*.06,0,0,R);
 glow.addColorStop(0,'rgba(0,40,125,.08)');glow.addColorStop(.55,'rgba(0,101,240,'+(.075+pulse*.1)+')');glow.addColorStop(1,'rgba(0,20,60,0)');
 ctx.fillStyle=glow;ctx.fillRect(-R,-R,R*2,R*2);
 // Distinct atomic core: luminous elliptical paths rotate on independent axes.
 // No internal spectrum bars or jagged waveform rings.
 let activity=playing?(.65+pulse*1.8+impact*1.9):.4;
 for(let j=0;j<4;j++){
  const rotation=j*Math.PI/4+sec*(j%2?-.43:.32)*activity;
  const major=R*(.76-j*.075)*(1+.13*pulse+.22*impact);
  const minor=major*(.22+.15*Math.sin(sec*.78+j*1.3)+pulse*.10);
  ctx.save();ctx.rotate(rotation);
  ctx.beginPath();ctx.ellipse(0,0,major,Math.max(major*.15,minor),0,0,Math.PI*2);
  ctx.lineWidth=1.3+j*.22;ctx.strokeStyle=['rgba(87,181,255,.50)','rgba(102,233,255,.58)','rgba(142,133,255,.48)','rgba(109,206,255,.65)'][j];ctx.shadowBlur=9;ctx.shadowColor='#2678ff';ctx.stroke();
  // Each electron has a comet tail and travels along its own orbit.
  const head=sec*(1.45+j*.47)*activity*(j%2?-1:1)+j*1.6;
  for(let k=0;k<13;k++){
   const q=head-k*.085*(j%2?-1:1),x=Math.cos(q)*major,y=Math.sin(q)*minor;
   const size=(3.5+pulse*4+impact*5)*(1-k/15);
   ctx.fillStyle='rgba(90,215,255,'+((1-k/14)*.75)+')';ctx.shadowColor='#22c4ff';ctx.shadowBlur=12+pulse*18;ctx.beginPath();ctx.arc(x,y,Math.max(.5,size),0,Math.PI*2);ctx.fill()
  }
  ctx.restore()
 }
 // Smaller counter-rotating rings, glowing independently of the external bars.
 for(let j=0;j<3;j++){
  const rr=R*(.18+j*.095)*(1+pulse*.30);ctx.beginPath();ctx.arc(0,0,rr,sec*(j%2?-1.5:1.3)+j,sec*(j%2?-1.5:1.3)+j+Math.PI*1.45);
  ctx.strokeStyle='rgba(111,220,255,'+(.37+pulse*.55)+')';ctx.lineWidth=2+j*.45;ctx.shadowBlur=10+pulse*10;ctx.shadowColor='#30b7ff';ctx.stroke();
 }
 // A glowing nucleus pulses with continuing musical energy.
 const core=ctx.createRadialGradient(0,0,0,0,0,R*(.09+pulse*.25+impact*.22));core.addColorStop(0,'rgba(212,247,255,'+(.48+pulse*.45)+')');core.addColorStop(.22,'rgba(53,188,255,'+(.32+pulse*.4)+')');core.addColorStop(.66,'rgba(42,99,230,.10)');core.addColorStop(1,'rgba(4,32,117,0)');ctx.fillStyle=core;ctx.fillRect(-R,-R,2*R,2*R);
 // On strong musical transients, emit bright waves and sparks from the centre.
 for(const b of bursts){
  const progress=(t-b.start)/1150,fade=Math.pow(1-progress,1.2)*b.strength;
  const rr=R*(.025+.90*Math.pow(Math.max(0,progress),.72));
  if(progress<.25){
   const core=ctx.createRadialGradient(0,0,0,0,0,R*(.08+progress*.5));
   core.addColorStop(0,'rgba(190,243,255,'+(fade*.65)+')');core.addColorStop(.28,'rgba(49,168,255,'+(fade*.43)+')');core.addColorStop(1,'rgba(20,98,255,0)');ctx.fillStyle=core;ctx.fillRect(-R,-R,R*2,R*2)
  }
  for(let j=0;j<3;j++){
   const radius=Math.max(1,rr-j*R*.038);ctx.beginPath();ctx.arc(0,0,radius,0,Math.PI*2);ctx.strokeStyle='rgba(90,213,255,'+(fade*(.82-j*.18))+')';ctx.lineWidth=2.1+j*.8;ctx.shadowBlur=22;ctx.shadowColor='#0a98ff';ctx.stroke()
  }
  for(let j=0;j<24;j++){
   const a=b.seed+j*Math.PI*2/24,head=rr*(.65+.24*Math.sin(j*7.1)),tail=Math.max(0,head-24*(1-progress));
   ctx.beginPath();ctx.moveTo(Math.cos(a)*tail,Math.sin(a)*tail);ctx.lineTo(Math.cos(a)*head,Math.sin(a)*head);ctx.strokeStyle='rgba(155,226,255,'+(fade*.8)+')';ctx.lineWidth=2.2;ctx.stroke()
  }
 }
 // Release the interior clip and draw the high-contrast spectrum OUTWARDS.
 ctx.restore();ctx.save();ctx.translate(w/2,h/2);
 for(let i=0;i<128;i++){
  const a=i/128*Math.PI*2-Math.PI/2;
  const folded=Math.abs((i%64)-32)/32;
  const bin=Math.min(data?.length-1||511,2+Math.floor(Math.pow(folded,2.25)*280));
  const raw=playing?data[bin]/255:.035+.025*Math.sin(sec+i*.4);
  const m=playing?Math.pow(Math.max(0,(raw-.08)/.92),.83):raw;
  const inner=R+5,outer=inner+5+Math.min(106,m*85+impact*36);
  ctx.lineCap='round';ctx.strokeStyle='rgba(104,238,255,'+(.42+Math.min(.58,m*.75+impact*.25))+')';ctx.lineWidth=2.4+m*1.8+impact*.6;ctx.shadowBlur=12+m*19;ctx.shadowColor='#168dff';ctx.beginPath();ctx.moveTo(Math.cos(a)*inner,Math.sin(a)*inner);ctx.lineTo(Math.cos(a)*outer,Math.sin(a)*outer);ctx.stroke()
 }
 ctx.shadowBlur=18;ctx.shadowColor='#2582ff';ctx.lineWidth=2.2;ctx.strokeStyle='rgba(104,211,255,.92)';ctx.beginPath();ctx.arc(0,0,R-2,0,Math.PI*2);ctx.stroke();
 ctx.restore();requestAnimationFrame(draw)
}
requestAnimationFrame(draw);
