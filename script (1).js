const cover=document.getElementById('cover');
const invitation=document.getElementById('invitation');
// song.mp3 is already trimmed to the 30 seconds starting at 0:20 of the original track.
const START=0, DURATION=30, END=START+DURATION;
const audio=document.getElementById('weddingSong');
let fading=false;
function seekStart(){try{audio.currentTime=START;}catch(_){}}
audio.addEventListener('loadedmetadata',()=>{if(audio.paused)seekStart();});
audio.addEventListener('timeupdate',()=>{
  if(audio.currentTime>=END-1.5&&!fading){
    fading=true;
    const t=setInterval(()=>{audio.volume=Math.max(0,audio.volume-0.1);if(audio.volume<=0.01||audio.currentTime>=END){clearInterval(t);audio.pause();audio.volume=1;fading=false;seekStart();}},150);
  }
});
document.getElementById('openInvite').addEventListener('click',()=>{
  // must run directly inside the click so iPhone allows sound
  if(audio.readyState>=1)seekStart();
  const p=audio.play();if(p&&p.catch)p.catch(()=>{});
  cover.classList.add('opening');
  setTimeout(()=>{cover.style.display='none';invitation.classList.remove('hidden');window.scrollTo({top:0,behavior:'smooth'});},1500);
});
// Wedding time: 17 December 2026, 4:00 PM Cairo time.
const target=new Date('2026-12-17T16:00:00+02:00').getTime();
function tick(){let diff=target-Date.now();if(diff<0)diff=0;const d=Math.floor(diff/86400000);const h=Math.floor(diff%86400000/3600000);const m=Math.floor(diff%3600000/60000);const s=Math.floor(diff%60000/1000);document.getElementById('days').textContent=d;document.getElementById('hours').textContent=String(h).padStart(2,'0');document.getElementById('minutes').textContent=String(m).padStart(2,'0');document.getElementById('seconds').textContent=String(s).padStart(2,'0');}
tick();setInterval(tick,1000);
