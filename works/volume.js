/* Shared volume setting for all Selected works. */
(() => {
  const audio=document.getElementById('music');
  const input=document.getElementById('volume');
  const output=document.getElementById('volumeValue');
  const key='selected-music-volume';
  let gain=null;
  let level=35;
  function clamp(v){return Math.max(0,Math.min(100,Math.round(v)));}
  try {
    const saved=localStorage.getItem(key);
    if(saved!==null && saved.trim()!=='' && Number.isFinite(Number(saved)))level=clamp(Number(saved));
  }catch{}
  function apply(){
    input.value=String(level);
    output.value=String(level)+'%';
    output.textContent=String(level)+'%';
    input.setAttribute('aria-valuetext',level+'퍼센트');
    if(gain){gain.gain.value=level/100;}
    else{audio.volume=level/100;}
  }
  input.addEventListener('input',()=>{
    level=clamp(Number(input.value));apply();
    try{localStorage.setItem(key,String(level));}catch{}
  });
  // Put the gain after the analyser so reducing listening volume does not
  // shrink the music-driven animation.
  window.selectedVolume={
    connect(context,node){
      gain=context.createGain();
      gain.gain.value=level/100;
      audio.volume=1;
      node.connect(gain);
      gain.connect(context.destination);
    }
  };
  apply();
})();
