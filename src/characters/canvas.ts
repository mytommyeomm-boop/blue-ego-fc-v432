export const FW=96,FH=128,FRAMES=16,INK='#0a0f1f';export type P=[number,number][];
export const mix=(c:string,f:number)=>'#'+[1,3,5].map(i=>{const v=parseInt(c.slice(i,i+2),16);return Math.round(f<0?v*(1+f):v+(255-v)*f).toString(16).padStart(2,'0')}).join('');
export function canvas(){const g:(string|undefined)[]=Array(FW*FH);
 const px=(x:number,y:number,c:string,w=1,h=1)=>{x=Math.round(x);y=Math.round(y);for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>=0&&i<FW&&j>=0&&j<FH)g[j*FW+i]=c};
 const poly=(p:P,c:string,line=true,...more:P[])=>{const m=new Set<number>();
  for(const q of [p,...more]){const xs=q.map(v=>v[0]),ys=q.map(v=>v[1]),x0=Math.max(0,Math.floor(Math.min(...xs))),x1=Math.min(FW-1,Math.ceil(Math.max(...xs))),y1=Math.min(FH-1,Math.ceil(Math.max(...ys)));
  for(let y=Math.max(0,Math.floor(Math.min(...ys)));y<=y1;y++)for(let x=x0;x<=x1;x++){let inside=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const[a,b]=q[i],[d,e]=q[j],X=x+.5,Y=y+.5;if(b>Y!==e>Y&&X<(d-a)*(Y-b)/(e-b)+a)inside=!inside}if(inside)m.add(y*FW+x)}}
  const has=(x:number,y:number)=>x>=0&&x<FW&&m.has(y*FW+x);
  if(line)m.forEach(k=>{const x=k%FW,y=k/FW|0;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{if(!has(x+a,y+b))px(x+a,y+b,INK)})});
  m.forEach(k=>{const x=k%FW,y=k/FW|0;g[k]=!line?c:!has(x+4,y)?mix(c,-.3):!has(x-2,y)?mix(c,.2):c})};
 const quad=(a:[number,number],b:[number,number],r1:number,r2:number):P=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d;
  return[[a[0]+nx*r1,a[1]+ny*r1],[b[0]+nx*r2,b[1]+ny*r2],[b[0]-nx*r2,b[1]-ny*r2],[a[0]-nx*r1,a[1]-ny*r1]]};
 // two segments share one outline, so joints have no seam
 const limb=(a:[number,number],b:[number,number],r1:number,r2:number,c:string,next?:P)=>poly(quad(a,b,r1,r2),c,true,...(next?[next]:[]));;
 return{g,px,poly,limb,quad}}
export type Cv=ReturnType<typeof canvas>;
