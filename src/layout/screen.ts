// size from the real game container, not the device screen
const box=document.getElementById('g'),w=box?.clientWidth||innerWidth,h=box?.clientHeight||innerHeight;
const long=Math.max(w,h),short=Math.max(1,Math.min(w,h));
export const W=Math.max(960,Math.min(1280,Math.round(540*long/short))),H=540,OX=(W-960)/2;
