const cover=document.getElementById('cover');
const invitation=document.getElementById('invitation');
// Song: plays from second 20 for 30 seconds (start=20 & end=50 in the iframe URL).
let ytPlayer=null;
const tag=document.createElement('script');tag.src='https://www.youtube.com/iframe_api';document.head.appendChild(tag);
let ytReady=false,pendingPlay=false;
window.onYouTubeIframeAPIReady=()=>{ytReady=true;if(pendingPlay)attachPlayer();};
function attachPlayer(){
  if(ytPlayer||!window.YT||!YT.Player)return;
  ytPlayer=new YT.Player('weddingSong',{events:{onReady:e=>{try{e.target.playVideo();}catch(_){}}}});
}
document.getElementById('openInvite').addEventListener('click',()=>{
  const song=document.getElementById('weddingSong');
  song.src=song.dataset.src;
  pendingPlay=true;
  if(ytReady)attachPlayer();
  cover.classList.add('opening');
  setTimeout(()=>{
    cover.style.display='none';invitation.classList.remove('hidden');window.scrollTo({top:0,behavior:'smooth'});
    // retry once the player is visible, in case the first attempt was blocked
    try{if(ytPlayer&&ytPlayer.getPlayerState&&ytPlayer.getPlayerState()!==1)ytPlayer.playVideo();}catch(_){}
  },1500);
});
// Wedding time: 17 December 2026, 4:00 PM Cairo time.
const target=new Date('2026-12-17T16:00:00+02:00').getTime();
function tick(){let diff=target-Date.now();if(diff<0)diff=0;const d=Math.floor(diff/86400000);const h=Math.floor(diff%86400000/3600000);const m=Math.floor(diff%3600000/60000);const s=Math.floor(diff%60000/1000);document.getElementById('days').textContent=d;document.getElementById('hours').textContent=String(h).padStart(2,'0');document.getElementById('minutes').textContent=String(m).padStart(2,'0');document.getElementById('seconds').textContent=String(s).padStart(2,'0');}
tick();setInterval(tick,1000);
