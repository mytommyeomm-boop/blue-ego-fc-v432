import Phaser from 'phaser';import type {Look} from '../save';import {paint,FW,FH,FRAMES} from './painter';
const ANIM:Record<string,[number[],number]>={idle:[[0,0,1,2,3,3,2,1,0,4],6],walk:[[5,6,7,8],7],run:[[9,10,11,12],12],turn:[[0,13,14,13],4],show:[[15,15,15,0,1,2,3,4],5],preview:[[0,1,2,3,0,4],5]};
// painted frames are kept, so going back to an earlier choice costs nothing (240 frames is about 12 MB)
const cache=new Map<string,Uint8ClampedArray>(),looks=new Map<string,{look:string,done:Set<number>}>();
function pixels(l:Look,f:number){const id=JSON.stringify({...l,name:''})+f;let d=cache.get(id);if(d)return d;
 d=new Uint8ClampedArray(FW*FH*4);const out=d;paint(l,f).forEach((col,i)=>{if(!col)return;const v=parseInt(col.slice(1),16);out.set([v>>16,v>>8&255,v&255,255],i*4)});
 cache.set(id,d);if(cache.size>240)cache.delete(cache.keys().next().value!);return d}
// paint only the frames an animation uses, the first time it is played
function need(s:Phaser.Scene,key:string,frames:number[]){const info=looks.get(key)!,t=s.textures.get(key) as Phaser.Textures.CanvasTexture,l=JSON.parse(info.look) as Look;let added=false;
 for(const f of frames)if(!info.done.has(f)){t.context.putImageData(new ImageData(pixels(l,f),FW,FH),f*FW,0);info.done.add(f);added=true}
 if(added)t.refresh()}
// the texture and animations are created once per key; a new look only repaints the pixels
export function build(s:Phaser.Scene,l:Look,key='p',anim='idle'){
 const look=JSON.stringify(l),fresh=!s.textures.exists(key);
 if(!fresh&&looks.get(key)?.look===look)return need(s,key,ANIM[anim][0]);
 const t=(fresh?s.textures.createCanvas(key,FW*FRAMES,FH):s.textures.get(key)) as Phaser.Textures.CanvasTexture;
 if(fresh)for(let f=0;f<FRAMES;f++)t.add(f,0,f*FW,0,FW,FH);else t.context.clearRect(0,0,FW*FRAMES,FH);
 looks.set(key,{look,done:new Set()});need(s,key,[0,...ANIM[anim][0]]);
 if(fresh)Object.entries(ANIM).forEach(([n,[a,fps]])=>s.anims.create({key:key+n,frames:a.map(f=>({key,frame:f})),frameRate:fps,repeat:-1}))}
export function play(s:Phaser.Scene,p:Phaser.GameObjects.Sprite,name:string,key='p'){need(s,key,ANIM[name][0]);return p.play(key+name)}
