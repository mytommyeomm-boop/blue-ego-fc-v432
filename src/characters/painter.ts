import {O,type Look} from '../save.ts';import {canvas,mix,INK,type P} from './canvas.ts';import {HAIR} from './parts/hair.ts';import {head} from './parts/face.ts';
export {FW,FH,FRAMES} from './canvas.ts';
// per body: head top, head scale, shoulder, waist, hip, hip height, limb radius, stance, lean
const BODY=[{t:26,k:.95,sw:13,ww:8,hw:9,hip:84,r:3.6,st:11,lean:3},{t:23,k:1,sw:16,ww:10,hw:11,hip:83,r:4,st:8,lean:0},{t:27,k:.95,sw:23,ww:15,hw:14,hip:90,r:6,st:15,lean:0},{t:14,k:.84,sw:15,ww:9,hw:10,hip:72,r:3.6,st:7,lean:-1},{t:20,k:.93,sw:19,ww:11,hw:11,hip:79,r:4.5,st:10,lean:0},{t:24,k:.98,sw:19,ww:7,hw:8,hip:76,r:3,st:17,lean:4}];
export function paint(l:Look,f:number):(string|undefined)[]{
 const cv=canvas(),{g,px,poly,limb,quad}=cv,B=BODY[l.body];
 const move=f>=5&&f<13,run=move&&f>=9,side=f===13,back=f===14,pose=f===15,p=move?(f-5)%4:0,s=move?[1,0,-1,0][p]:0,bob=f===2||f===3?1:move&&p%2?-2:0;
 const skin=O.skin[l.skin],hc=O.hairColor[l.hairColor],jc=O.color[l.color],sh=O.shorts[l.shorts],so=O.socks[l.socks],bt=O.boots[l.boots],j=l.jersey,A=j===6?'#ffc93a':'#35e0ff',W='#ffffff';
 const lean=side?0:run?3:B.lean,cx=48+lean,sw=side?B.sw*.55:B.sw,ww=side?B.ww*.7:B.ww,hw=side?B.hw*.7:B.hw;
 const top=B.t+bob,T=(x:number,y:number):[number,number]=>[Math.round(cx+x*B.k),Math.round(top+y*B.k)],ny=top+Math.round(34*B.k),sy=ny+4,hy=B.hip+(bob<0?bob:0);
 const hair=HAIR[l.hair],dkh=mix(hc,-.4),lth=mix(hc,.5),sway=f===1||f===2?1:-s*2,at=(q:P)=>q.map(([x,y])=>T(x+(y>30?sway:0),y));
 if(hair.back.length&&!side&&!back)poly(at(hair.back),mix(hc,-.15));
 // legs and boots
 [-1,1].forEach(d=>{const up=move&&s===d?(run?14:6):0,hx=48+d*(side?2:hw*.6),fx=48+d*(side?3:B.st)+(side?s*d*(run?16:9):0),fy=117-up,kx=(hx+fx)/2+(side?3:d),ky=(hy+fy)/2-(up>>2);
  limb([hx,hy],[kx,ky],B.r+1.5,B.r,skin,quad([kx,ky],[fx,fy],B.r,B.r*.65));limb([kx+(fx-kx)*.2,ky+(fy-ky)*.2],[fx,fy],B.r+.3,B.r*.75,so);
  px(kx+(fx-kx)*.25-B.r+1,ky+(fy-ky)*.25,W,B.r*2-1,2);
  const t=side?1:d,a=t<0?6:0,b=t>0?6:0,r=B.r;
  poly([[fx-r,fy-1],[fx+r,fy-1],[fx+r+b,fy+3],[fx+r+b,fy+6],[fx-r-a,fy+6],[fx-r-a,fy+3]],bt);px(fx-r-a,fy+5,bt==='#ffffff'?A:W,r*2+6,1);px(fx-2,fy+1,INK,4,1);px(fx-2,fy+3,INK,4,1);[-r-a/2,0,r+b/2-1].forEach(o=>px(fx+o,fy+7,INK,2,2));
  // shorts leg
  const len=j<2?.95:j===5?.55:.75;limb([48+d*(side?1:hw*.5),hy-3],[hx+(kx-hx)*len+d,hy+(ky-hy)*len],hw*.55,B.r+2.5,sh);
  limb([48+d*(side?2:hw-1),hy-1],[kx+d*(B.r-1),hy+(ky-hy)*len-1],.8,.8,A)});
 poly([[cx-ww,hy-8],[cx+ww,hy-8],[48+hw,hy],[48-hw,hy]],sh);
 // arms
 const long=j===4||j===5,bare=j===1,glove=j===4;
 const arm=(d:number)=>{const S:[number,number]=[cx+d*(side?0:sw-2),sy+3],m=move?s*d*(run?10:5):0;
  let E:[number,number]=[S[0]+d*(side?0:l.body===2?6:3)+(side?m:0),sy+17-Math.abs(m)/3],H:[number,number]=[E[0]+(side?(run?8:2):d*(l.body===2?0:1))+(side?m:0),sy+31-(m>0?m:0)-(run?5:0)];
  if(!move&&!side&&l.body===1&&d<0){E=[S[0]-9,sy+15];H=[cx-ww-1,hy-10]}
  if(!move&&!side&&l.body===0&&d>0){E=[S[0]+6,sy+15];H=[S[0]+9,sy+27]}
  if(pose&&d>0){E=[S[0]+10,sy+6];H=[S[0]+8,sy-13]}
  limb(S,E,B.r+.6,B.r-.5,skin,quad(E,H,B.r-.5,B.r*.65));
  if(!bare){const q=long?E:[S[0]+(E[0]-S[0])*.6,S[1]+(E[1]-S[1])*.6] as [number,number];limb(S,q,B.r+1.8,B.r+.8,jc,long?quad(E,[E[0]+(H[0]-E[0])*.8,E[1]+(H[1]-E[1])*.8],B.r,B.r*.8):undefined);if(!long)px(q[0]-B.r,q[1]-1,A,B.r*2,2)}
  const h=glove?B.r+1.5:B.r-.5;poly([[H[0]-h,H[1]-2],[H[0]+h,H[1]-2],[H[0]+h,H[1]+h],[H[0],H[1]+h+2],[H[0]-h,H[1]+h]],glove?'#d8f23a':skin);
  if(l.acc===2&&d>0)px(S[0]+(E[0]-S[0])*.7-B.r,S[1]+(E[1]-S[1])*.7,'#ffc93a',B.r*2+2,4)};
 if(!side)arm(-1);
 poly([[cx-B.r,ny-6],[cx+B.r,ny-6],[cx+B.r+1,sy+2],[cx-B.r-1,sy+2]],mix(skin,-.2));
 // torso
 poly([[cx-sw,sy+3],[cx-sw*.5,sy-2],[cx+sw*.5,sy-2],[cx+sw,sy+3],[cx+sw*[.8,.8,.95,.7,.85,.55][l.body],sy+[13,13,17,11,15,10][l.body]],[cx+ww,hy-7],[cx-ww,hy-7],[cx-sw*[.8,.8,.95,.7,.85,.55][l.body],sy+[13,13,17,11,15,10][l.body]]],jc);
 const bot=hy-8,mid=Math.round((sy+bot)/2),line=(x0:number,y0:number,x1:number,y1:number,c:string,w=2)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))||1;for(let i=0;i<=n;i++)px(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,c,w,1)};
 if(j===0)px(cx-ww,mid+2,W,ww*2,3);
 if(j===1){line(cx-sw*.7,sy+2,cx-ww+2,bot,A);line(cx+sw*.7-2,sy+2,cx+ww-4,bot,A)}
 if(j===2)for(let x=-ww+3;x<ww-2;x+=6)px(cx+x,sy+6,'#1f5fd6',3,bot-sy-6);
 if(j===3)line(cx-sw*.6,sy+1,cx+ww-5,bot,W,5),line(cx-sw*.6+7,sy+1,cx+ww+2,bot,'#ffc93a',1);
 if(j===4){px(cx-sw*.8,sy+8,'#d8f23a',sw*1.6,4);px(cx-ww,bot-3,INK,ww*2,3)}
 if(j===5){poly([[cx-sw+3,sy+2],[cx-2,sy+10],[cx-sw*.7,sy+13]],INK,false);poly([[cx+sw-3,sy+2],[cx+2,sy+10],[cx+sw*.7,sy+13]],INK,false);line(cx,sy+4,cx,bot,A)}
 if(j===6){line(cx-sw+2,sy+4,cx,mid,A,4);line(cx+sw-5,sy+4,cx,mid,A,4);px(cx-ww,bot-2,A,ww*2,3)}
 if(back||!side){const nx=back?cx-6:cx-3,y=back?sy+8:Math.min(sy+10,hy-20);px(nx,y,INK,11,11);[1,7].forEach(o=>{px(nx+o,y+1,W,3,9);px(nx+o-1,y+2,W,1,1)})}
 if(!back&&!side){if(j===5)px(cx-6,sy-4,jc,12,5),px(cx-1,sy-3,A,2,6);else if(j===2)poly([[cx-7,sy-3],[cx,sy+3],[cx+7,sy-3],[cx+6,sy+3],[cx,sy+5],[cx-6,sy+3]],W);else for(let i=0;i<6;i++){px(cx-6+i,sy-2+i,W,2,1);px(cx+5-i,sy-2+i,W,2,1)}
  px(cx-sw*.8,sy+7,'#ffc93a',5,4);px(cx-sw*.8+1,sy+11,'#ffc93a',3,2)}
 px(cx-ww,hy-8,W,ww*2,1);
 arm(1);
 head(cv,l,skin,hc,O.eyes[l.eyes],T,side,back,f===4);
 // hair
 const c=hair.crown,n=c.length;
 if(back){if(hair.back.length)poly(at(hair.back),hc);poly(at([...c,[9,29],[4,24],[0,32],[-4,24],[-9,29]]),hc)}
 else if(side){const tail:P=hair.back.length?hair.back.map(([x,y])=>[Math.min(x*.6-7,2),y]):[];if(tail.length)poly(at(tail),mix(hc,-.15));
  poly(at([...c.map(([x,y]):[number,number]=>[x*.95-2,y>22&&x>0?14:y]),[13,l.hair===7?28:19],[9,10],[4,19],[1,13],[-2,25],[-8,29]]),hc)}
 else poly(at([...c,...hair.bang]),hc);
 // strands and shine
 c.forEach(([x,y],i)=>{if(i<1||i>n-2)return;const[a,b]=T(x*.85,y+3),[d,e]=T(x*.35,Math.min(9,y+9));for(let k=0;k<=8;k++){const X=Math.round(a+(d-a)*k/8),Y=Math.round(b+(e-b)*k/8);if(g[Y*96+X])px(X,Y,i%2?dkh:lth,k<4?2:1,1)}});
 for(let x=-11;x<=11;x++){const[a,b]=T(x,6+[0,1,3,1][(x+12)%4]+(x*x>60?2:0));px(a,b,lth,1,(x&3)===2?4:2)}
 if(l.hair===8){const alt=hc==='#e8eefc'?'#2d7dff':'#e8eefc',t=new Set([hc,mix(hc,.2),mix(hc,-.3),mix(hc,-.15),dkh,lth]);for(let y=0;y<128;y++)for(let x=cx+1;x<96;x++){const v=g[y*96+x];if(v&&t.has(v)&&y<ny+8)px(x,y,v===hc?alt:mix(alt,-.25))}}
 if(l.acc===1){const[a,b]=T(-14,10);px(a,b,A,28*B.k,4);px(a+3,b+1,W,9,1);if(side||back)limb([a+2,b+2],[a-7,b+12+sway],2,1,A)}
 if(l.acc===3&&!back)(side?[1]:[-13,2]).forEach(x=>{const[a,b]=T(x,25);px(a,b,'#8ff3ff',11,1);px(a,b-5,'#8ff3ff',1,5);px(a+10,b-5,'#8ff3ff',1,5)});
 return g}
