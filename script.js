const cover=document.getElementById('cover');
const invitation=document.getElementById('invitation');
document.getElementById('openInvite').addEventListener('click',()=>{
  const song=document.getElementById('weddingSong');
  song.src=song.dataset.src;
  cover.classList.add('opening');
  setTimeout(()=>{cover.style.display='none';invitation.classList.remove('hidden');window.scrollTo({top:0,behavior:'smooth'});},1500);
});
// Wedding time: 17 December 2026, 4:00 PM Cairo time.
const target=new Date('2026-12-17T16:00:00+02:00').getTime();
function tick(){let diff=target-Date.now();if(diff<0)diff=0;const d=Math.floor(diff/86400000);const h=Math.floor(diff%86400000/3600000);const m=Math.floor(diff%3600000/60000);const s=Math.floor(diff%60000/1000);document.getElementById('days').textContent=d;document.getElementById('hours').textContent=String(h).padStart(2,'0');document.getElementById('minutes').textContent=String(m).padStart(2,'0');document.getElementById('seconds').textContent=String(s).padStart(2,'0');}
tick();setInterval(tick,1000);
