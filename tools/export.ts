import {writeFileSync} from 'node:fs';import {paint,FW,FH,FRAMES} from '../src/characters/painter.ts';import {DEF} from '../src/save.ts';
// body,face,eyeShape,eyes,brows,mouth,mark,hair,hairColor,jersey,color,skin,acc
const D=[[0,0,0,0,1,2,0,0,0,3,3,0,0],[1,2,2,1,0,0,0,5,2,0,0,0,0],[2,3,5,2,3,1,1,9,5,1,1,2,2],[3,4,1,3,4,0,4,3,3,5,5,1,0],[0,1,3,1,2,3,2,4,1,4,4,3,0],[1,0,4,0,0,4,3,8,4,6,3,0,1],[2,2,0,2,1,1,0,1,4,2,2,3,0],[3,0,5,0,3,2,0,6,0,6,1,0,0],[0,2,2,1,0,0,0,2,1,0,0,1,3],[1,4,3,3,2,0,0,7,5,2,2,0,0]];
const K=['body','face','eyeShape','eyes','brows','mouth','mark','hair','hairColor','jersey','color','skin','acc'];
const W=FW*FRAMES,out=Buffer.alloc(W*FH*D.length*4);
D.forEach((v,r)=>{const l={...DEF,...Object.fromEntries(K.map((k,i)=>[k,v[i]]))};for(let f=0;f<FRAMES;f++)paint(l,f).forEach((c,i)=>{if(!c)return;const o=((r*FH+(i/FW|0))*W+f*FW+i%FW)*4;[1,3,5].forEach((k,n)=>out[o+n]=parseInt(c.slice(k,k+2),16));out[o+3]=255})});
writeFileSync('/tmp/sheet.raw',out);
