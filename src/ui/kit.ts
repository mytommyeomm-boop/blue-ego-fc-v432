import Phaser from 'phaser';import {W,H,OX} from '../layout/screen';
export const txt=(s:Phaser.Scene,x:number,y:number,t:string,z=16,c='#eaf4ff')=>s.add.text(x,y,t,{fontFamily:'monospace',fontSize:z+'px',color:c,fontStyle:'bold'}).setOrigin(.5).setDepth(12);
export function panel(s:Phaser.Scene,x:number,y:number,w:number,h:number,line=0x2a86ff){const g=s.add.graphics().setDepth(8),c=14;
 const p=[[x+c,y],[x+w,y],[x+w,y+h-c],[x+w-c,y+h],[x,y+h],[x,y+c]].map(([a,b])=>new Phaser.Math.Vector2(a,b));
 g.fillStyle(0x07102a,.93).fillPoints(p,true).lineStyle(2,line).strokePoints(p,true);return g}
export function button(s:Phaser.Scene,x:number,y:number,w:number,label:string,fn:()=>void,on=false,h=48){
 const r=s.add.rectangle(x,y,w,h,on?0x1f6fff:0x0d1b42).setStrokeStyle(2,on?0x8ff3ff:0x274b8f).setDepth(10).setInteractive({useHandCursor:true});
 const t=txt(s,x,y,label,14);r.on('pointerover',()=>r.setStrokeStyle(2,0x8ff3ff)).on('pointerout',()=>r.setStrokeStyle(2,on?0x8ff3ff:0x274b8f)).on('pointerup',fn);return[r,t] as const}
export function go(s:Phaser.Scene,k:string){if(!s.input.enabled)return;s.input.enabled=false;s.cameras.main.fadeOut(180);s.cameras.main.once('camerafadeoutcomplete',()=>s.scene.start(k,{}))}
export function enter(s:Phaser.Scene,fade=true){s.input.enabled=true;s.cameras.main.setScroll(-OX,0);if(fade)s.cameras.main.fadeIn(220);
 if(s.scene.key!=='LobbyScene')s.input.keyboard!.on('keydown-ESC',()=>go(s,'LobbyScene'))}
export function motes(s:Phaser.Scene,n=24){for(let i=0;i<n;i++){const p=s.add.rectangle(Math.random()*W-OX,Math.random()*H,2,2,0x6fdcff,.6).setDepth(5);
 s.tweens.add({targets:p,y:p.y-70,alpha:0,duration:2500+Math.random()*3000,repeat:-1})}}
function bake(s:Phaser.Scene,key:string,draw:(g:Phaser.GameObjects.Graphics)=>void){
 if(!s.textures.exists(key)){const g=s.make.graphics({},false);g.translateCanvas(OX,0);draw(g);g.generateTexture(key,W,H);g.destroy()}
 return s.add.image(-OX,0,key).setOrigin(0)}
export function facility(s:Phaser.Scene){bake(s,'facility',g=>{
 [0x040818,0x07102a,0x0a173c,0x10245c].forEach((c,i)=>g.fillStyle(c).fillRect(-OX,i*95,W,95));
 g.fillStyle(0x081030).fillRect(-OX,380,W,160);
 for(let x=-OX;x<=960+OX;x+=80){g.fillStyle(0x0b1a44).fillRect(x,70,54,250).fillStyle(0x2a86ff,.5).fillRect(x+4,76,3,230);g.lineStyle(1,0x2a86ff,.35).lineBetween(x,380,480+(x-480)*1.9,540)}
 [386,410,450,510].forEach(y=>g.lineStyle(1,0x2a86ff,.35).lineBetween(-OX,y,960+OX,y));});}
export function stadium(s:Phaser.Scene){const L=-OX,R=960+OX,PH=456,Y=68,PW=704,X=480-PW/2,CX=480,CY=Y+PH/2,m=PW/105;
 bake(s,'stands',g=>{const box=(x:number,y:number,w:number,h:number,c:number)=>g.fillStyle(c).fillRect(x,y,w,h);box(L,0,W,540,0x050a18);
  for(let x=L,i=0;x<R;x+=46,i++){const h=24+(i*37)%30;box(x,54-h,42,h,0x0d1736);box(x+8+(i%3)*9,58-h,4,5,0x35628f)}box(L,56,W,484,0x141f48)});
 [0,1,2].forEach(k=>{const c=bake(s,'crowd'+k,g=>{const cols=[0x35c8ff,0xeaf4ff,0x1f5fd6,0x52608f,0xffb03a];let i=0;for(let y=60;y<532;y+=11)for(let x=L+4;x<R;x+=11,i++)if(i%3===k&&(y<76||x<100||x>850))g.fillStyle(cols[(i*7)%5]).fillRect(x+(y%2)*4,y,6,7)});
  s.tweens.add({targets:c,y:-2,duration:350,delay:k*180,yoyo:true,repeat:-1})});
 bake(s,'pitch',f=>{const r=(x:number,y:number,w:number,h:number,c:number)=>f.fillStyle(c).fillRect(x,y,w,h);
  r(X-16,Y-12,PW+32,PH+20,0x0b3b35);r(X-16,Y-12,PW+32,6,0x2a86ff);for(let i=0;i<10;i++)r(X+i*PW/10,Y,PW/10,PH,i%2?0x147052:0x17805c);
  f.lineStyle(2,0xeaf4ff).strokeRect(X,Y,PW,PH).lineBetween(CX,Y,CX,Y+PH).strokeCircle(CX,CY,9.15*m);r(CX-2,CY-2,5,5,0xffffff);
  [[X,1],[X+PW,-1]].forEach(([x,d])=>{const area=(w:number,h:number)=>f.strokeRect(d>0?x:x-w,CY-h/2,w,h);area(16.5*m,40.3*m);area(5.5*m,18.3*m);
   f.strokeRect(d>0?x-14:x,CY-3.66*m,14,7.32*m);r(x+d*11*m-2,CY-2,4,4,0xffffff);f.beginPath().arc(x+d*11*m,CY,9.15*m,d>0?-.93:Math.PI-.93,d>0?.93:Math.PI+.93).strokePath()});
  r(CX-32,Y+PH,64,8,0x02050d)});
 [50,910].forEach(x=>{bake(s,'mast'+x,g=>{g.fillStyle(0x52608f).fillRect(x-3,40,6,100).fillStyle(0xeaf4ff).fillRect(x-18,22,36,18)});
  const t=x<480?340:620,l=bake(s,'beam'+x,g=>g.fillStyle(0x6fdcff,.12).fillTriangle(x-16,40,x+16,40,t+130,420).fillTriangle(x-16,40,t+130,420,t-130,420)).setBlendMode('ADD');
  s.tweens.add({targets:l,alpha:.4,duration:1500,yoyo:true,repeat:-1})});
 s.add.rectangle(480,30,230,40,0x02050d).setStrokeStyle(2,0x35c8ff);const sc=txt(s,480,30,'EGO 0 - 0 RIVAL',18,'#35e0ff');let n=0;
 s.time.addEvent({delay:2200,loop:true,callback:()=>sc.setText(++n%2?'BE THE STRIKER':'EGO 0 - 0 RIVAL')});}
