// Witty's own chair. Seat top at y .50, forward +z. Frame of bent tube, wheels with laced spokes, everything a little nicer than it needs to be.
import {T,V,rnd,clamp,mix,sstep,noise,col,vary,at,tube,ball,lathe,box,bx,geo,surf,ring,cyl} from './lib.mjs';
import * as A from './props.mjs';
const chrome=col('#a9adb8'),brass=col('#d19a3a'),red=col('#a8241c'),black=col('#1a161c'),leather=col('#7c1f1a');
/** wheel in the yz plane, hub at 0. outer side +x */
export const wheel=(R,{sp=28,ty=.017,hub=.030,rim=chrome,push=0,side=1}={})=>at([0,0,0],[0,90,0],()=>{geo('cloth',new T.TorusGeometry(R-ty,ty,10,48),black);geo('metal',new T.TorusGeometry(R-ty*2.15,ty*.62,8,48),rim);
 for(let i=0;i<sp;i++){const a=i/sp*6.2832,s=i&1?1:-1,k=(i>>1)&1?1:-1,b=a+k*.95;tube('metal',[[Math.cos(b)*hub*.86,Math.sin(b)*hub*.86,s*hub*.75],[Math.cos(a)*(R-ty*2.3),Math.sin(a)*(R-ty*2.3),0]],.0014,chrome,{sides:4,caps:false})}
 at([0,0,-hub*1.1],[90,0,0],()=>lathe('metal',[[.001,0],[hub*.5,0],[hub*.95,hub*.2],[hub*.95,hub*.42],[hub*.42,hub*.6],[hub*.42,hub*1.6],[hub*.95,hub*1.78],[hub*.95,hub*2],[hub*.5,hub*2.2],[.001,hub*2.2]],brass,{seg:16}));
 if(push){geo('metal',new T.TorusGeometry(R-ty*3.2,.0085,8,48).translate(0,0,side*.045),brass);for(let i=0;i<6;i++){const a=i/6*6.2832;tube('metal',[[Math.cos(a)*(R-ty*2.4),Math.sin(a)*(R-ty*2.4),0],[Math.cos(a)*(R-ty*3.2),Math.sin(a)*(R-ty*3.2),side*.045]],.004,chrome,{sides:5})}
  // hub cap: the lid of a small dim sum pot
  at([0,0,side*hub*1.15],[side*90,0,0],()=>lathe('metal',[[.001,.030],[.012,.028],[.014,.020],[.008,.016],[.03,.013],[.062,.002],[.064,-.003],[.05,-.004]],brass,{seg:24}))}});
export const chair=()=>{const t=(p,r=.0115,c=chrome)=>tube('metal',p,r,c,{sides:9,curve:true,seg:p.length*6}),X=.232;
 for(const s of[-1,1]){at([s*.315,.315,-.075],[0,0,0],()=>wheel(.315,{push:1,side:s}));tube('metal',[[s*X,.315,-.075],[s*.33,.315,-.075]],.010,chrome,{sides:8});
  // side frame: handle, back post, seat rail, front leg down to the footplate
  t([[s*X,.985,-.385],[s*X,1.005,-.33],[s*X,.985,-.265],[s*X,.9,-.245],[s*X,.62,-.225],[s*X,.18,-.215]]);tube('satin',[[s*X,.972,-.42],[s*X,.99,-.345]],.018,black,{sides:10});for(let i=0;i<5;i++)at([s*X,.974+i*.0035,-.412+i*.015],[13,0,0],()=>ring('satin',.0185,.0022,black,{seg:14,sides:5}));
  t([[s*X,.475,-.222],[s*X,.475,.18],[s*X,.462,.235],[s*X,.40,.262],[s*X,.22,.305],[s*X,.135,.355],[s*X,.112,.40]]);tube('metal',[[s*X,.19,-.215],[s*X,.19,.30]],.010,chrome,{sides:8});tube('metal',[[s*X,.475,.05],[s*X,.19,.05]],.008,chrome,{sides:8});
  // arm rest with its panel
  t([[s*X,.70,-.235],[s*X,.705,.10],[s*X,.695,.155],[s*X,.64,.185],[s*X,.476,.19]]);at([s*X,.722,-.035],[0,0,0],()=>box('satin',.058,.034,.27,leather,{bev:.015,seg:[2,1,5],rough:.002}));for(let i=0;i<5;i++)at([s*(X+.030),.722,-.14+i*.052],[0,0,0],()=>ball('metal',.005,brass,{seg:[7,5]}));
  surf('cloth',6,8,(u,v)=>[s*(X-.002),mix(.49,.69,u),mix(-.215,.17,v)],red,{two:true});
  // front caster
  at([s*.205,.075,.235],[0,s*14,0],()=>{wheel(.075,{sp:10,ty:.013,hub:.013});for(const q of[-1,1])tube('metal',[[q*.020,0,0],[q*.020,.07,.012],[0,.10,.022]],.006,chrome,{sides:6,curve:true,seg:6});tube('metal',[[0,.09,.022],[0,.17,.022]],.011,chrome,{sides:8})});
  // foot plate
  at([s*.115,.100,.425],[-6,0,0],()=>{box('metal',.20,.012,.17,col('#6f6a70'),{bev:.005});for(let i=0;i<5;i++)box('metal',.17,.016,.006,chrome,{bev:.002}),0;for(let i=-2;i<3;i++)at([0,.008,i*.03],[0,0,0],()=>box('metal',.17,.006,.006,chrome,{bev:.002}))});tube('metal',[[s*X,.112,.40],[s*.12,.100,.425]],.009,chrome,{sides:7})}
 // X brace, seat and back: quilted oxblood leather with brass nails
 tube('metal',[[-X,.19,-.06],[X,.465,-.06]],.009,chrome,{sides:8});tube('metal',[[X,.19,-.04],[-X,.465,-.04]],.009,chrome,{sides:8});
 surf('satin',14,12,(u,v)=>{const x=u*2-1;return[x*.225,.496-.022*(1-x*x)+.006*Math.abs(Math.sin(u*9.42)*Math.sin(v*9.42)),mix(-.225,.205,v)]},leather,{two:true});
 surf('satin',16,14,(u,v)=>{const x=u*2-1;return[x*.228,mix(.55,.955,v),-.262-.030*(1-x*x)+.010*Math.abs(Math.sin(u*12.57)*Math.sin(v*12.57))]},leather,{two:true});
 for(const s of[-1,1])for(let i=0;i<8;i++)at([s*.226,.57+i*.052,-.250],[0,0,0],()=>ball('metal',.0065,brass,{seg:[7,5]}));
 // bell, cup holder with his own bowl, and a little flag, so the short customers see him coming
 at([-X,.748,.085],[0,0,-6],()=>{lathe('metal',[[.030,0],[.031,.006],[.026,.022],[.012,.031],[.001,.032]],brass,{seg:18});tube('metal',[[.026,.004,0],[.044,.002,.012]],.003,chrome,{sides:5})});
 tube('metal',[[-X-.0,.62,-.25],[-X-.02,1.15,-.30],[-X-.02,1.72,-.325]],.0045,chrome,{sides:6,curve:true,seg:10});surf('cloth',8,4,(u,v)=>[-X-.02-u*.26,1.70-v*.17*(1-u)-u*.085,-.325+.022*Math.sin(u*7)*u],col('#e8641c'),{two:true})};
