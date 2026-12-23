import Phaser from 'phaser';import {O,DEF,load,save,type Key,type Look} from '../save';import {build,play} from '../characters/sprite';
import {txt,panel,button,go,enter,motes,facility,stadium} from '../ui/kit';import {W,OX} from '../layout/screen';
export class BootScene extends Phaser.Scene{constructor(){super('BootScene')}create(){this.scene.start('LoadingScene')}}
export class LoadingScene extends Phaser.Scene{constructor(){super('LoadingScene')}create(){enter(this);txt(this,480,240,'BLUE EGO FC',44);const b=this.add.rectangle(360,300,1,8,0x35c8ff).setOrigin(0,.5);
 this.tweens.add({targets:b,width:240,duration:500,onComplete:()=>go(this,'LobbyScene')})}}
export class LobbyScene extends Phaser.Scene{constructor(){super('LobbyScene')}create(){enter(this);facility(this);motes(this);const l=load();build(this,l);
 panel(this,12,12,180,516);const e=this.add.graphics().setDepth(11);e.fillStyle(0x35e0ff).fillTriangle(102,24,132,42,72,42).fillTriangle(72,42,132,42,102,86).fillStyle(0xffb03a).fillTriangle(108,36,92,58,104,56).fillTriangle(104,52,116,52,96,76);txt(this,102,102,'BLUE EGO FC',18);
 const nav:[string,()=>void][]=[['HOME',()=>this.scene.restart()],['CHARACTER',()=>go(this,'CharacterCreationScene')],['CUSTOMIZE',()=>go(this,'CustomizationScene')],['STADIUM',()=>go(this,'StadiumScene')],['SETTINGS',()=>this.settings()]];
 const icons=['▲','●','◆','■','≡'];nav.forEach(([n,fn],i)=>button(this,102,154+i*68,156,`${icons[i]}  ${n}`,fn,i===0,56));
 const beam=this.add.triangle(0,0,450,-40,560,450,340,450,0x6fdcff,.12).setOrigin(0);this.tweens.add({targets:beam,alpha:.4,duration:1800,yoyo:true,repeat:-1});
 this.add.ellipse(450,462,290,62,0x0d1b42).setStrokeStyle(3,0x35e0ff);this.add.ellipse(450,462,220,40,0x2a86ff,.45);
 const p=this.add.sprite(450,470,'p').setOrigin(.5,1).setScale(3).setDepth(6).setInteractive();play(this,p,'idle');
 const poses=['show','walk','run','turn','idle'];let i=0;p.on('pointerup',()=>play(this,p,poses[i++%5]));txt(this,450,515,'TAP PLAYER TO POSE',13,'#8ff3ff');
 panel(this,664,30,280,480);txt(this,804,58,'PLAYER ID CARD',14,'#ffb03a');txt(this,804,96,l.name,28);txt(this,804,128,'STRIKER  ·  LV 1',15,'#35e0ff');
 this.add.rectangle(804,260,180,200,0x10245c).setStrokeStyle(2,0x35e0ff).setDepth(9);this.add.sprite(804,162,'p',0).setOrigin(.5,0).setCrop(0,0,96,96).setScale(2).setDepth(10);
 txt(this,804,386,O.jersey[l.jersey],16);txt(this,804,410,`HAIR: ${O.hair[l.hair]}`,13,'#8fa8d8');
 button(this,804,462,240,'EDIT CHARACTER',()=>go(this,'CharacterCreationScene'),true,56)}
 settings(){const all:{destroy():void}[]=[];all.push(this.add.rectangle(480,270,W,540,0,.8).setDepth(20).setInteractive(),txt(this,480,140,'SETTINGS',28).setDepth(22));
  const b=(y:number,n:string,f:()=>void)=>{const[r,t]=button(this,480,y,320,n,f);r.setDepth(21);t.setDepth(22);all.push(r,t);return t};
  const close=()=>{this.input.keyboard!.off('keydown-ESC',close);all.forEach(o=>o.destroy())};
  b(215,'TOGGLE FULLSCREEN',()=>this.scale.toggleFullscreen());let sure=false;
  const t=b(280,'RESET SAVED PLAYER',()=>{if(!sure){sure=true;t.setText('TAP AGAIN TO ERASE')}else{save({...DEF});this.scene.restart()}});
  b(345,'CLOSE',close);this.input.keyboard!.on('keydown-ESC',close)}}
class Editor extends Phaser.Scene{look!:Look;tab!:Key;tabs:Key[]=[];heading='';fresh=true;
 ui:Phaser.GameObjects.GameObject[]=[];anim='preview';redraw=()=>{};
 init(){this.look=load();this.tab=this.tabs[0];this.ui=[];this.anim='preview'}
 create(){enter(this);facility(this);motes(this,12);const l=this.look;build(this,l,'e',this.anim);
  panel(this,12,12,210,516);panel(this,610,12,338,516);txt(this,117,40,this.heading,20,'#35e0ff');
  const redraw=this.redraw=()=>{build(this,l,'e',this.anim);this.ui.forEach(o=>o.destroy());draw()};
  const label=(k:Key)=>({body:'BODY',face:'FACE',eyeShape:'EYE SHAPE',eyes:'EYE COLOR',hairColor:'HAIR COLOR',mark:'DETAILS',color:'KIT COLOR',acc:'ACCESSORY'} as Partial<Record<Key,string>>)[k]??k.toUpperCase();
  this.add.ellipse(416,448,250,54,0x0d1b42).setStrokeStyle(3,0x35e0ff);const p=this.add.sprite(416,456,'e').setOrigin(.5,1).setScale(3).setDepth(6);play(this,p,'preview','e');
  const anim=['walk','run','turn','show','preview'];let a=0;button(this,416,500,200,'CHANGE POSE',()=>{this.anim=anim[a++%5];play(this,p,this.anim,'e')});
  const draw=()=>{const start=this.children.length;txt(this,416,32,l.name,26);
  this.tabs.forEach((k,i)=>button(this,67+(i%2)*100,92+Math.floor(i/2)*60,96,label(k),()=>{this.tab=k;redraw()},k===this.tab,52));
  const list:readonly string[]=O[this.tab],cur=l[this.tab],pick=(i:number)=>{l[this.tab]=(i+list.length)%list.length;redraw()};
  txt(this,779,40,label(this.tab),20);txt(this,779,68,list[cur][0]==='#'?`COLOR ${cur+1} OF ${list.length}`:list[cur],15,'#ffb03a');
  list.forEach((v,i)=>{const pt=list.length>10?44:54,x=699+(i%2)*160,y=108+Math.floor(i/2)*pt,on=cur===i;
   if(v[0]==='#')this.add.rectangle(x,y,146,pt-4,Number('0x'+v.slice(1))).setDepth(10).setStrokeStyle(on?5:1,on?0x8ff3ff:0x52608f).setInteractive().on('pointerup',()=>pick(i));else button(this,x,y,146,v,()=>pick(i),on,pt-6)});
  button(this,699,376,146,'< PREV',()=>pick(cur-1));button(this,859,376,146,'NEXT >',()=>pick(cur+1));
  let sure=false;const[,rt]=button(this,699,436,146,'RESET',()=>{if(!sure){sure=true;rt.setText('CONFIRM?')}else{Object.assign(l,{...DEF,name:l.name});redraw()}});
  button(this,859,436,146,'CANCEL',()=>go(this,'LobbyScene'));
  button(this,779,496,306,'SAVE',()=>{if(save(l))go(this,'LobbyScene');else txt(this,416,62,'SAVE FAILED: STORAGE BLOCKED',13,'#ff8080')},true);
  this.ui=this.children.list.slice(start)};
  const step=(d:number)=>{const n=O[this.tab].length;l[this.tab]=(l[this.tab]+d+n)%n;redraw()};
  this.input.keyboard!.on('keydown-LEFT',()=>step(-1)).on('keydown-RIGHT',()=>step(1));
  this.events.once('shutdown',()=>this.input.keyboard!.off('keydown-LEFT').off('keydown-RIGHT'));
  draw()}}
export class CharacterCreationScene extends Editor{constructor(){super('CharacterCreationScene');this.tabs=['body','skin','face','eyeShape','eyes','brows','mouth','mark','hair','hairColor'];this.heading='CHARACTER'}
 create(){super.create();button(this,117,476,180,'EDIT NAME',()=>{const n=window.prompt('Player name (max 12)',this.look.name)?.trim();if(n){this.look.name=n.slice(0,12);this.redraw()}})}}
export class CustomizationScene extends Editor{constructor(){super('CustomizationScene');this.tabs=['jersey','color','shorts','socks','boots','acc'];this.heading='CUSTOMIZE'}}
export class StadiumScene extends Phaser.Scene{constructor(){super('StadiumScene')}create(){enter(this);stadium(this);motes(this,30);build(this,load());
 const p=this.add.sprite(300,340,'p').setOrigin(.5,1).setScale(.5);play(this,p,'walk');this.tweens.add({targets:p,x:620,duration:5000,yoyo:true,repeat:-1});
 const main=this.cameras.main,ui=this.cameras.add(0,0,W,540).setScroll(-OX,0);ui.ignore([...this.children.list]);const n=this.children.length;
 let z=false;button(this,70,30,120,'< LOBBY',()=>go(this,'LobbyScene'));button(this,890,30,120,'ZOOM',()=>{z=!z;main.zoomTo(z?1.4:1,400)});main.ignore(this.children.list.slice(n))}}
