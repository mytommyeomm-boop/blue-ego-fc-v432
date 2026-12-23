import Phaser from 'phaser';import * as S from './scenes';import {W,H} from './layout/screen';
const game=new Phaser.Game({type:Phaser.AUTO,parent:'g',pixelArt:true,roundPixels:true,backgroundColor:'#050a18',scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH,width:W,height:H},
 scene:[S.BootScene,S.LoadingScene,S.LobbyScene,S.CharacterCreationScene,S.CustomizationScene,S.StadiumScene]});
// refit when the WebView container changes size (system bars, resume)
new ResizeObserver(()=>game.scale.refresh()).observe(document.getElementById('g')!);
