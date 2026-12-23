import {INK,mix,type Cv,type P} from '../canvas.ts';import type {Look} from '../../save.ts';
// right half of each jaw, temple to chin
const JAW=[[[13,12],[13,23],[9,29],[1,35]],[[14,12],[15,23],[11,30],[5,33]],[[13,12],[13,24],[10,30],[4,34]],[[14,12],[14,27],[11,33],[5,34]],[[12,12],[12,25],[8,33],[2,38]],[[14,12],[13,20],[8,27],[2,36]]];
// lid and lower edge per column, inner to outer
const EYE=[['3322111100','5678887654'],['4444333322','6677777665'],['3333334455','6777777766'],['2100000123','7899999987'],['3100001134','6788888875'],['0123333210','5688877642']];
export function head(cv:Cv,l:Look,skin:string,hc:string,iris:string,T:(x:number,y:number)=>[number,number],side:boolean,back:boolean,blink:boolean){
 const{px,poly}=cv,J=JAW[l.face] as P,at=(q:P)=>q.map(([x,y])=>T(x,y)),dk=mix(skin,-.22);
 if(!side)[-1,1].forEach(d=>poly(at([[12*d,17],[18*d,16],[16*d,25],[12*d,25]]),skin));
 const outline:P=side?[[-9,4],[9,4],[13,14],[13,19],[17,24],[13,26],[12,J[3][1]-2],[6,J[3][1]],[-7,28]]:[[-J[0][0],8],[J[0][0],8],...J,...[...J].reverse().map(([x,y]):[number,number]=>[-x,y])];
 poly(at(outline),skin);if(back)return;
 if(!side)poly(at([[9,14],[J[1][0]-1,14],[J[1][0]-1,J[1][1]],[J[2][0]-1,J[2][1]-1]]),mix(skin,-.13),false);
 const e=EYE[l.eyeShape],big=l.eyeShape===3||l.eyeShape===4,br=[[0,0,0],[2,0,-2],[-2,-3,-2],[1,-1,-3],[1,1,0]][l.brows];
 (side?[1]:[-1,1]).forEach(d=>{const X=(u:number)=>side?3+u:d*(2+u)-(d<0?1:0);
  br.forEach((v,i)=>{for(let u=i*3;u<i*3+3;u++){const[x,y]=T(X(u),15+v-(big?2:0));px(x,y,mix(hc,-.5),1,l.brows===1?2:1)}});
  for(let u=0;u<10;u++){const[x,y]=T(X(u),18);const a=+e[0][u]-1,b=+e[1][u];if(blink){px(x,y+4+(u>2&&u<7?1:0),INK);continue}
   px(x,y+a,INK,1,2);for(let j=a+2;j<b;j++){const inIris=u>=(big?2:3)&&u<=(big?7:6);px(x,y+j,inIris?mix(iris,j<a+4?-.5:j>b-3?.5:0):'#ffffff')}
   if(u>1&&u<8)px(x,y+b,dk);if(u===4||(u===5&&l.eyeShape!==5)){px(x,y+a+3,INK,1,Math.max(1,b-a-5))}if(u===3)px(x,y+a+2,'#ffffff',1,2)}
  if(!blink){const[x,y]=T(X(10),18);px(x,y+ +e[0][9]-2,INK,1,2)}});
 const[nx,ny]=T(side?13:1,26);px(nx,ny,dk,1,2);
 const[mx,my]=T(side?7:-3,30),lip='#7c2f38',m=l.mouth;
 if(m===0)px(mx+1,my,lip,5,1);if(m===1){px(mx,my-1,INK,8,1);px(mx+1,my,'#ffffff',6,2);px(mx+2,my+2,INK,4,1)}
 if(m===2){px(mx+1,my,lip,4,1);px(mx+5,my-1,lip,2,1)}if(m===3){px(mx+1,my-1,INK,6,5);px(mx+2,my,'#ffffff',4,1);px(mx+2,my+2,'#c0475a',4,1)}if(m===4){px(mx+2,my,lip,3,2);px(mx+1,my+1,lip)}
 const mk=(x:number,y:number,c:string,w=1,h=1)=>{const[a,b]=T(side?Math.abs(x)-2:x,y);px(a,b,c,w,h)};
 if(l.mark===1)for(let i=0;i<9;i++)mk(5+(i>>2),13+i*2,'#b8323a',1,2);
 if(l.mark===2)[[-10,25],[-7,26],[-9,28],[7,25],[10,26],[8,28]].forEach(([x,y])=>mk(x,y,mix(skin,-.4)));
 if(l.mark===3){mk(-11,26,'#35e0ff',6,2);mk(6,26,'#35e0ff',6,2)}
 if(l.mark===4){mk(-8,27,INK,1,5);mk(8,27,INK,1,5)}
}
