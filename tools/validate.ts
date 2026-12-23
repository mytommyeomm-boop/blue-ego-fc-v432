// ทุกตัวเลือกต้องเปลี่ยนภาพจริง และทุกเฟรมต้องไม่ว่าง
import {paint,FRAMES} from '../src/characters/painter.ts';import {O,DEF,type Key} from '../src/save.ts';
let bad=0,n=0;const fail=(m:string)=>{bad++;console.log('FAIL',m)};
for(const k in O){const seen=new Map<string,number>();O[k as Key].forEach((_,i)=>{const l={...DEF,[k]:i,...(k==='color'||k==='jersey'?{}:{})};const s=[0,14].map(f=>paint(l,f).join()).join();n++;if(seen.has(s))fail(`${k} ${i} same as ${seen.get(s)}`);seen.set(s,i)})}
for(let body=0;body<O.body.length;body++)for(let hair=0;hair<O.hair.length;hair++)for(let f=0;f<FRAMES;f++){n++;if(paint({...DEF,body,hair},f).filter(Boolean).length<1500)fail(`empty body${body} hair${hair} f${f}`)}
console.log(n,'checks',bad,'failed');process.exit(bad?1:0);
