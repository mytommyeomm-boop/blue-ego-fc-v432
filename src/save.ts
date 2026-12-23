export const O={skin:['#ffd9b8','#e8b088','#b9784f','#7a4a30'],body:['Agile striker','Playmaker','Power forward','Tall specialist','Balanced athlete','Unique specialist'],face:['V-line','Round','Oval','Square','Long','Diamond'],eyeShape:['Sharp','Narrow','Relaxed','Large','Round','Fierce'],mouth:['Calm','Grin','Smirk','Shout','Pout'],mark:['None','Scar','Freckles','War paint','Eye lines'],eyes:['#35c8ff','#3fbf6a','#c9962e','#8a5cff'],brows:['Flat','Angry','Raised','Sharp','Focused'],
hair:['Spiky','Messy','Medium','Long','Curly','Side part','Twin fang','Asymmetric','Two-tone','Striker','Textured crop','Wolf layers'],hairColor:['#141a2e','#5a3420','#e8c65a','#e8eefc','#2d7dff','#c43a4a'],
jersey:['Blue training','Black training','White match','Striker','Keeper','Neo Volt','Tournament'],color:['#1f5fd6','#161a2a','#eef2ff','#c22b45','#2fae66','#7b3fe0'],
shorts:['#10245c','#0c0e18','#eef2ff','#c22b45'],socks:['#1f5fd6','#161a2a','#eef2ff','#35e0ff'],boots:['#35e0ff','#ffffff','#ff5a36','#111111'],acc:['None','Headband','Captain band','Glasses']};
export type Key=keyof typeof O;
export type Look={name:string}&Record<Key,number>;
export const DEF:Look={name:'ACE',skin:0,body:0,face:0,eyeShape:0,mouth:0,mark:0,eyes:0,brows:1,hair:0,hairColor:0,jersey:0,color:0,shorts:0,socks:0,boots:0,acc:0};
export function load():Look{try{const s=JSON.parse(localStorage.getItem('look')||'{}'),l={...DEF};
 if(typeof s.name==='string')l.name=s.name.trim().slice(0,12)||DEF.name;
 for(const k in O){const v=s[k];if(Number.isInteger(v)&&v>=0&&v<O[k as Key].length)l[k as Key]=v}if(s.mark===undefined&&s.face===2){l.face=0;l.mark=1} // V3 'Scar' face
 return l}catch{return{...DEF}}}
export const save=(l:Look)=>{try{localStorage.setItem('look',JSON.stringify(l));return true}catch{return false}};
