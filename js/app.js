
AOS.init();
function openInvite(){
 document.getElementById('cover').style.display='none';
 const m=document.getElementById('music');
 m.volume=.3;
 m.play().catch(()=>{});
}
const target=new Date('2026-06-21T11:00:00');
setInterval(()=>{
 let d=target-new Date();
 let days=Math.floor(d/86400000);
 let hrs=Math.floor((d%86400000)/3600000);
 let min=Math.floor((d%3600000)/60000);
 let sec=Math.floor((d%60000)/1000);
 document.getElementById('countdown').innerHTML=`${days} días ${hrs}h ${min}m ${sec}s`;
},1000);
document.getElementById('musicBtn').onclick=()=>{
 let m=document.getElementById('music');
 if(m.paused)m.play(); else m.pause();
}
