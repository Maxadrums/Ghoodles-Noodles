// Worms. One body made from a curve: every segment is a bulge that sags over the next, creases pinch where it bends.
import {T,V,rnd,clamp,mix,sstep,noise,fbm,col,vary,lerpc,at,withM,tube,ball,lathe,box,bx,geo,surf,ring,plate,poly,cyl} from './lib.mjs';
import {Sculpt,stamp} from './sculpt.mjs';
export const flesh=col('#d4965a'),fleshL=col('#f0c184'),fleshD=col('#86382a');
/** body for a Sculpt: pts = middle line from head to tail, rad = radius at each point. seg = segment length as a share of the radius */
export const bodyFn=(pts,rad,{seg=.62,bulge=.17,sd=1,n=9,face=0}={})=>{const C=new T.CatmullRomCurve3(pts.map(p=>V(...p)),false,'centripetal'),N=(pts.length-1)*n,P=[],R=[],F=[];let ph=0;for(let i=0;i<=N;i++){const t=i/N,q=C.getPoint(t),k=t*(rad.length-1),j=Math.min(rad.length-2,Math.floor(k)),r=mix(rad[j],rad[j+1],k-j);if(i)ph+=q.distanceTo(P[i-1])/(seg*r*2);P.push(q);R.push(r);F.push(ph)}
 const A=P.flatMap(p=>[p.x,p.y,p.z]),am=[...Array(400)].map((_,i)=>.72+.5*Math.abs(noise(i*7.3+sd,sd)));
 return(x,y,z)=>{let b=1e18,S=0,T0=0;for(let i=0;i<N;i++){const a=i*3,dx=A[a+3]-A[a],dy=A[a+4]-A[a+1],dz=A[a+5]-A[a+2],px=x-A[a],py=y-A[a+1],pz=z-A[a+2];let h=(px*dx+py*dy+pz*dz)/(dx*dx+dy*dy+dz*dz);h=h<0?0:h>1?1:h;const ex=px-dx*h,ey=py-dy*h,ez=pz-dz*h,d=ex*ex+ey*ey+ez*ez;if(d<b){b=d;S=i;T0=h}}
  const r=R[S]+(R[S+1]-R[S])*T0;b=Math.sqrt(b)-r;if(b>r*.8)return b*.8;let f=F[S]+(F[S+1]-F[S])*T0;f+=.24*noise(x/r*.55+sd,y/r*.55,z/r*.55);const s=Math.floor(f),p=f-s,sn=Math.sin(Math.PI*Math.pow(p,1.15)),q=(Math.sqrt(sn*sn+.075)-.274)/.763,w=sstep(0,1.4,f)*(face?sstep(face*.55,face*1.15,f)*.85+.15:1);
  const fold=.018*r*noise(x/r*2.4+sd,y/r*4,z/r*2.4)*(1-q*.6);return(b-r*bulge*(q*am[(s+7)%400]-.62)*w-fold)*.62}};
export const addBody=(S,pts,rad,o={},k=.01)=>{const f=bodyFn(pts,rad,o),b=[1e9,1e9,1e9,-1e9,-1e9,-1e9];pts.forEach((p,i)=>{const r=rad[Math.min(rad.length-1,Math.round(i*(rad.length-1)/(pts.length-1)))]*1.5;for(let a=0;a<3;a++){b[a]=Math.min(b[a],p[a]-r);b[a+3]=Math.max(b[a+3],p[a]+r)}});S.fn(f,b,k);S.q[S.q.length-1].key=JSON.stringify([pts,rad,o]);return f};
/** damp skin: pale on the bulges, sore pink in the creases, a few veins and freckles */
export const wormPaint=(sd=0,{a=flesh,b=fleshL,d=fleshD,k=1}={})=>(t,p,n,e,hol)=>{const[x,y,z]=p.map(v=>v*k);if(t=='g'||t=='gum'){const q=noise(x*90,y*90,z*90);return lerpc(col('#a83238'),col('#d8686a'),clamp(q*.8+.4))}if(t=='throat')return lerpc([.16,.012,.018],[.03,.004,.008],clamp(hol));if(t=='nos')return[.05,.012,.012];
 const u=fbm(x*9+sd,y*9,z*9),s=noise(x*42,y*42+sd,z*42);let c=lerpc(a,b,clamp(.45+u*.9+n[1]*.28));const v=Math.abs(noise(x*14+sd*3,y*8,z*14+4));c=lerpc(c,[.42,.13,.16],sstep(.05,0,v)*.32);c=lerpc(c,d,sstep(.15,1,hol)*.85);return c.map(q=>q*(1+s*.05))};
// ---------- what worms wear
/** a fez: felt, cord, tassel that hangs to the side. base at 0, h high */
export const fez=(r=.075,h=.10,c=col('#b01f1c'),{side=1,tas=col('#e2a32c')}={})=>{const q=r*.80;lathe('wool',[[r*.94,.004],[r*1.02,0],[r*1.03,.006],[r*1.0,.012],[mix(r,q,.5)*.995,h*.5],[q,h*.955],[q*.97,h*.99],[q*.9,h],[.001,h*1.012]],c,{seg:r<.09?16:32,shade:(x,y,z)=>1+.14*noise(x*60,y*60,z*60)-.25*sstep(h*.12,0,y)});
 lathe('satin',[[.001,h*1.0],[r*.09,h*1.01],[r*.10,h*1.06],[r*.05,h*1.12],[.001,h*1.13]],tas,{seg:10});const S=side;tube('satin',[[0,h*1.08,0],[S*q*.5,h*1.06,q*.1],[S*q*1.02,h*1.0,q*.16],[S*r*1.10,h*.72,q*.2],[S*r*1.14,h*.42,q*.2]],r*.022,tas,{sides:6,curve:true,seg:14});
 at([S*r*1.14,h*.42,q*.2],[0,0,0],()=>{ball('satin',r*.10,tas,{seg:[10,7]});ring2('satin',r*.085,-r*.10,r*.03,vary(tas,.1));for(let i=0;i<16;i++){const a=i*2.4,d=r*.075*Math.sqrt((i+.5)/16);tube('satin',[[Math.cos(a)*d,-r*.06,Math.sin(a)*d],[Math.cos(a)*d*1.5,-r*.4,Math.sin(a)*d*1.5],[Math.cos(a)*d*1.9,-r*rnd(.72,.86),Math.sin(a)*d*1.9]],r*.018,vary(tas,.2),{sides:4,caps:false})}})};
const ring2=(m,R,y,r,c)=>at([0,y,0],[90,0,0],()=>ring(m,R,r,c,{seg:16,sides:6}));
/** round spectacles: w = middle to middle, r = lens radius. dark = sunglasses */
export const specs=(w,r,{dark=true,c=col('#c9973f'),arm=.12,sag=.012,bend=.03,th=.0028}={})=>{for(const s of[-1,1])at([s*w/2,0,0],[0,s*9,0],()=>{geo('metal',new T.TorusGeometry(r,th,8,32),c);if(dark)geo('satin',new T.SphereGeometry(r*2.1,20,8,0,6.2832,0,Math.asin(1/2.1)).rotateX(Math.PI/2).translate(0,0,-r*2.1*Math.cos(Math.asin(1/2.1))+.0004),[.010,.008,.012]);tube('metal',[[s*r,.0,0],[s*(r+.010),.002,-.006],[s*(r+.012+bend*.5),.002,-arm*.5],[s*(r+.004+bend*.6),-sag,-arm]],th*.8,c,{sides:6,curve:true,seg:10})});
 tube('metal',[[-w/2+r*.96,r*.28,.0],[0,r*.50,.007],[w/2-r*.96,r*.28,.0]],th*.9,c,{sides:6,curve:true,seg:10})};
/** one tooth, root at 0, tip along -y */
export const tooth=(l,w,c=col('#e8d8a8'))=>stamp('wt'+(l*1e4|0)+(w*1e4|0),()=>new Sculpt().cap([0,l*.15,0],[0,-l*.55,w*.06],w*.5,w*.36,.004).cap([0,-l*.55,w*.06],[0,-l,w*.22],w*.36,w*.07,.004).mesh({h:l*.09,tris:70,paint:(t,p)=>lerpc([.86,.74,.44],[.42,.22,.07],sstep(-l*.35,l*.15,p[1])),err:.05}),'satin');
/** ring of teeth in the opening of a mouth in the xy plane, tips to the middle and a little forward */
export const teethRing=(rx,ry,n,l,w,{gap=[],z=0,tilt=24}={})=>{for(let i=0;i<n;i++){if(gap.includes(i))continue;const a=i/n*6.2832+.12,k=rnd(.78,1.18);at([Math.cos(a)*rx,Math.sin(a)*ry,z],[0,0,a*57.2958-90+rnd(-7,7)],()=>at([0,0,0],[-tilt+rnd(-6,6),0,0],()=>tooth(l*k,w*rnd(.86,1.1))))}};
/** tongue: over the lower lip and out */
export const tongue=(pts,rad,key)=>stamp('tongue'+key,()=>{const S=new Sculpt();for(let i=0;i<pts.length-1;i++)for(const x of[-1,1])S.cap([pts[i][0]+x*rad[i]*.55,pts[i][1],pts[i][2]],[pts[i+1][0]+x*rad[i+1]*.55,pts[i+1][1],pts[i+1][2]],rad[i]*.55,rad[i+1]*.55,rad[i]*.7);for(let i=0;i<pts.length-1;i++)S.cap([pts[i][0],pts[i][1]+rad[i]*.62,pts[i][2]+rad[i]*.45],[pts[i+1][0],pts[i+1][1]+rad[i+1]*.62,pts[i+1][2]+rad[i+1]*.45],rad[i]*.09,rad[i]*.09,rad[i]*.3,true,'none');return S.mesh({h:rad[0]*.12,tris:900,paint:(t,p,n,e,h)=>lerpc(col('#c8444e'),col('#7a1c2c'),clamp(h+.25*noise(p[0]*200,p[1]*200,p[2]*200))),err:.004})},'satin');
// ---------- the man himself. Chair space: seat top at y .50, he looks along +z
export const LADLE=[.98,1.02,.30];
const WB=[[0,1.545,-.100],[.004,1.46,-.092],[.0,1.32,-.080],[-.012,1.14,-.092],[-.018,.96,-.118],[-.006,.80,-.112],[.004,.685,-.02],[.004,.665,.14],[.0,.56,.315],[-.004,.38,.375],[.01,.235,.40],[.13,.165,.50],[.32,.20,.60],[.50,.40,.62],[.66,.68,.55],[.82,.90,.42],[.93,.985,.33],[.995,1.0,.245],[1.04,1.03,.30],[.995,1.055,.36],[.93,1.075,.31],[.975,1.10,.245],[1.035,1.125,.285]];
const WR=[.082,.096,.117,.138,.158,.174,.186,.184,.172,.160,.138,.122,.104,.088,.074,.060,.050,.043,.038,.033,.028,.022,.013];
const MOU=[0,1.300,.040];
export const wittyS=()=>{const S=new Sculpt();S.tag='a';addBody(S,WB,WR,{sd:5,face:2.2,seg:.46,bulge:.22});
 // cheeks, brow and muzzle swell out of the top segments
 S.ell([0,1.312,-.005],[.110,.085,.066],.09);for(const s of[-1,1]){S.cap([s*.010,1.436,.022],[s*.080,1.484,-.008],.0165,.0110,.020);S.cap([s*.016,1.424,.034],[s*.070,1.462,.012],.0075,.0060,.012);S.ell([s*.084,1.335,-.012],[.032,.040,.036],.05)}
 // lip: a thick rolled ring
 const L=i=>{const a=i/20*6.2832,k=1+.05*Math.sin(a*3+1);return[MOU[0]+Math.cos(a)*.060*k,MOU[1]+Math.sin(a)*.056*k,MOU[2]+.012-.020*Math.cos(a)**2+(Math.sin(a)<0?.008:0)]};for(let i=0;i<20;i++)S.cap(L(i),L(i+1),.0145,.0145,.010);
 S.ell([MOU[0],MOU[1],MOU[2]+.012],[.050,.046,.085],.008,true,'throat');S.ell([MOU[0],MOU[1]-.004,MOU[2]-.04],[.042,.038,.05],.012,true,'throat');
 for(let i=0;i<20;i++){const g=i=>{const a=i/20*6.2832;return[MOU[0]+Math.cos(a)*.0475,MOU[1]+Math.sin(a)*.0435,MOU[2]+.006-.016*Math.cos(a)**2]};S.cap(g(i),g(i+1),.0085,.0085,.005,false,'gum')}
 // nostrils, frown, smile lines
 for(const s of[-1,1]){S.ell([s*.011,1.381,.052],[.0048,.0036,.014],.003,true,'nos');for(let i=0;i<5;i++){const f=u=>{const t=u/5;return S.hit([s*(.074+.018*Math.sin(t*3)),1.375-t*.12,.2],[0,0,-1],.4).p};S.cap(f(i),f(i+1),.0022,.0022,.008,true,'none')}for(const x0 of[.006,.020])for(let i=0;i<3;i++){const f=u=>S.hit([s*(x0+u*.006),1.462+u*.014,.2],[0,0,-1],.4).p;S.cap(f(i),f(i+1),.0030,.0022,.008,true,'none')}}
 for(const y of[1.500,1.515])for(let i=0;i<8;i++){const f=u=>S.hit([(u/4-1)*.052,y+.004*Math.sin(u*1.3),.2],[0,0,-1],.4).p;S.cap(f(i),f(i+1),.0014,.0014,.005,true,'none')}
 return S};
export const smokePoint=[-.262,1.262,.215];
/** cigarette holder from the corner of the mouth */
const holder=()=>{const a=V(-.030,1.292,.052),b=V(-.262,1.250,.215),d=b.clone().sub(a),P=t=>a.clone().addScaledVector(d,t);tube('satin',[P(0),P(.62)],.0052,[.015,.010,.012],{sides:10});tube('metal',[P(.02),P(.09)],.0062,col('#d9a63c'),{sides:10});tube('metal',[P(.56),P(.66)],.0068,col('#d9a63c'),{sides:10});tube('cloth',[P(.64),P(.955)],.0052,[.85,.82,.74],{sides:10});tube('cloth',[P(.95),P(1.0)],.0054,[.16,.15,.15],{sides:10})};
export const holderTip=()=>[-.262,1.250,.215];
export const witty=({tris=26000,ember=null}={})=>{stamp('witty2',()=>wittyS().mesh({h:.0055,tris,paint:wormPaint(3,{a:col('#cc7a4a'),b:col('#efae72'),d:col('#6a2418')}),cav:.5,hot:[.62,.22,.20],err:.0016,cw:.3}),'satin');
 at([MOU[0],MOU[1],MOU[2]+.004],[0,0,0],()=>teethRing(.0465,.0425,17,.024,.0135,{gap:[5],tilt:30}));tongue([[.004,1.285,.010],[.006,1.276,.048],[.010,1.258,.080],[.014,1.226,.094],[.016,1.200,.090]],[.024,.026,.025,.021,.013],'w');
 at([0,1.412,.060],[4,0,-3],()=>specs(.094,.040,{arm:.13,bend:.018}));at([-.004,1.578,-.110],[-9,0,8],()=>fez(.112,.150,undefined,{side:-1}));holder()};
// ---------- the small ones
const EYE=(r,look=[0,0])=>{ball('satin',r,[.88,.84,.72],{seg:[10,7]});at([look[0]*r*.5,look[1]*r*.5,r*.62],[0,0,0],()=>ball('satin',r*.52,[.01,.008,.01],{seg:[8,5]}));at([look[0]*r*.5+r*.16,look[1]*r*.5+r*.2,r*1.08],[0,0,0],()=>ball('satin',r*.13,[1,1,1],{seg:[6,4]}))};
export{EYE};
/** the family. a,b,d = colours, fat = belly, mouth: wow | smile | grin | sulk | lips, lid 0..1, wear = what sits on the head and face (r = head radius, +z is forward) */
const T3=(m,p,r,c,o={})=>tube(m,p,r,c,{sides:5,curve:true,seg:p.length*3,...o});
const brows=(c,k,tilt,w=.075)=>r=>{for(const s of[-1,1])T3('cloth',[[s*r*.16,r*(.76-tilt*.12),r*.98],[s*r*.42,r*(.84+k),r*.98],[s*r*.70,r*(.74+tilt*.14),r*.80]],t=>r*w*(1-.55*Math.abs(t*2-1)),c)};
const lashes=r=>{for(const s of[-1,1])for(let i=0;i<4;i++)tube('cloth',[[s*r*(.44+i*.09),r*(.66-i*.035),r*(1.05-i*.055)],[s*r*(.52+i*.15),r*(.84-i*.05),r*(1.18-i*.07)]],r*.020,[.02,.01,.02],{sides:4,caps:false})};
const hatAt=(x,z,rot,fn)=>r=>at([x*r,r*.86,z*r],rot,()=>fn(r));
const both=(...f)=>r=>f.forEach(q=>q(r));
export const WHO={
 kevin:{a:'#d98a48',b:'#f4c27c',d:'#84341f',fat:1,mouth:'wow',eye:1.18,wear:r=>kidFez(9)(r)},
 doris:{a:'#d8707a',b:'#f5b0a4',d:'#8a2a40',fat:1.05,mouth:'lips',eye:1.05,lid:.34,lidC:'#5a86b0',wear:both(lashes,r=>{for(const s of[-1,1])at([s*r*.24,r*1.04,r*.18],[0,0,s*24],()=>geo('satin',new T.SphereGeometry(r*.25,10,7).scale(1.1,.72,.5),col('#d8203a')));ball2([0,r*1.02,r*.24],r*.10,col('#8e1226'));for(let i=0;i<13;i++){const a=i/13*6.2832;ball2([Math.cos(a)*r*1.18,-r*1.06+r*.10*Math.sin(a),r*.02+Math.sin(a)*r*1.12],r*.105,[.86,.82,.72])}})},
 steve:{a:'#8a5630',b:'#c08a50',d:'#3e1c10',fat:1.55,mouth:'grin',eye:.74,wear:both(brows([.04,.02,.015],-.04,0,.12),hatAt(0,-.05,[-6,0,0],r=>{lathe('wool',[[r*.90,-r*.12],[r*1.0,-r*.02],[r*.96,r*.16],[r*.90,r*.20],[r*.80,r*.42],[r*.45,r*.66],[.001,r*.72]],col('#2f7a8a'),{seg:18,shade:(x,y,z)=>y<r*.17?1.7:1});ball2([0,r*.80,0],r*.20,col('#e8d8a8'),'wool')}))},
 little:{a:'#ecca70',b:'#fbeab0',d:'#b0602c',fat:.82,mouth:'dummy',eye:1.35,wear:r=>{ball2([0,r*.12,r*1.12],r*.17,col('#e0402c'));geo2(new T.TorusGeometry(r*1.06,r*.20,7,18).rotateX(Math.PI/2).translate(0,-r*1.0,-r*.02),col('#3a8a6a'),'wool');T3('wool',[[r*.55,-r*1.0,r*.95],[r*.72,-r*1.3,r*1.2],[r*.66,-r*1.8,r*1.12]],r*.17,col('#3a8a6a'))}},
 ramona:{a:'#8a6a9c',b:'#c4a2c8',d:'#43264e',fat:.88,mouth:'sulk',eye:.9,wear:r=>{at([0,r*.42,r*1.06],[4,0,0],()=>specs(r*.84,r*.36,{arm:r*.7,bend:r*.16,th:r*.045,sag:r*.05,c:col('#e8c060')}));at([-r*.12,r*.90,-r*.02],[-10,0,16],()=>lathe('wool',[[r*.72,0],[r*.98,r*.10],[r*1.06,r*.22],[r*.80,r*.36],[r*.14,r*.42],[r*.05,r*.56],[.001,r*.57]],col('#c42a3a'),{seg:20}))}},
 udolf:{a:'#a89a86',b:'#d8ccb4',d:'#54443c',fat:1.12,mouth:'sulk',eye:.82,lid:.42,lidC:'#8a7a68',wrinkle:1,wear:both(brows([.86,.84,.78],.03,-.4,.17),r=>{for(const s of[-1,1])T3('cloth',[[0,-r*.10,r*1.14],[s*r*.30,-r*.16,r*1.14],[s*r*.62,-r*.34,r*.94],[s*r*.80,-r*.22,r*.84]],t=>r*.15*(1-.8*t),[.88,.86,.80]);at([r*.40,r*.42,r*1.15],[0,14,0],()=>geo('metal',new T.TorusGeometry(r*.33,r*.045,6,18),col('#d9a63c')));at([0,r*.84,-r*.05],[-6,0,-5],()=>lathe('wool',[[r*1.02,0],[r*1.12,r*.08],[r*.72,r*.06],[r*.72,r*.42],[r*.50,r*.66],[.001,r*.70]],col('#3a3038'),{seg:18}))})},
 mabel:{a:'#8f9a48',b:'#cfd488',d:'#3e4a1a',fat:1.25,mouth:'smile',eye:.95,lid:.2,lidC:'#6a7430',wear:both(brows([.10,.05,.02],0,.6,.08),r=>{at([0,r*.84,-r*.04],[-6,0,6],()=>lathe('wool',[[r*1.05,0],[r*1.10,r*.05],[r*.68,r*.06],[r*.66,r*.40],[r*.74,r*.98],[.001,r*1.0]],col('#251a30'),{seg:18,shade:(x,y,z)=>y>r*.1&&y<r*.36?4:1}));for(let i=0;i<14;i++){const a=i/14*6.2832;at([Math.cos(a)*r*1.24,-r*(1.12+.26*Math.max(0,Math.sin(a))),Math.sin(a)*r*1.24],[0,-a*57.3+90,i&1?90:0],()=>geo('metal',new T.TorusGeometry(r*.13,r*.042,5,9),col('#e0ac40')))}at([0,-r*1.52,r*1.32],[80,0,0],()=>lathe('metal',[[.001,-r*.05],[r*.26,-r*.04],[r*.28,0],[r*.24,r*.05],[.001,r*.06]],col('#e8b84a'),{seg:16}))})},
 pearl:{a:'#d8cfc4',b:'#f6f0e4',d:'#8c7a86',fat:1,mouth:'lips',eye:1,lid:.5,lidC:'#b88ab0',wear:r=>{lashes(r);for(let i=0;i<9;i++){const a=i*2.4,q=.95*Math.sqrt(i/9),y=Math.sqrt(Math.max(.05,1.12-q*q));curl_([Math.cos(a)*q*r,y*r*1.06,Math.sin(a)*q*r*.9-r*.02],[Math.cos(a)*q,y,Math.sin(a)*q],r*.40,col("#eac060"))}}}};
const NAMES=Object.keys(WHO),ball2=(p,r,c,m='satin')=>at(p,[0,0,0],()=>ball(m,r,c,{seg:[9,7]})),geo2=(g,c,m='satin')=>geo(m,g,c);
/** a flat curl of noodle, 2 turns, lying on a surface */
export const curl_=(p,n,r,c,o={})=>{const N=V(...n).normalize(),q=new T.Quaternion().setFromUnitVectors(V(0,0,1),N);withM(new T.Matrix4().makeRotationFromQuaternion(q).setPosition(...p),()=>{const P=[],t0=rnd(6.28),m=17;for(let i=0;i<=m;i++){const u=i/m,a=t0+u*12.6,k=r*(1-.84*u);P.push([Math.cos(a)*k,Math.sin(a)*k,r*.30*u])}tube('satin',P,r*.20,vary(c,.08),{sides:o.sides||5,curve:true,seg:o.seg||26})})};
export const kidAuto=k=>{let h=7;for(const c of k)h=(h*31+c.charCodeAt(0))%9973;return NAMES[h%NAMES.length]};
/** a grandchild: pts from head to tail, r = thickness. who picks a person from WHO, otherwise the key decides. sleep closes the eyes */
export const kid=(key,pts,r,{sd=1,tris=1200,dir=[0,0,1],look=[0,0],who=null,sleep=false,wear=null,hat=null}={})=>{const nm=who||kidAuto(key),W=WHO[nm],H=pts[0],n=pts.length,c3={a:col(W.a),b:col(W.b),d:col(W.d)},mo=sleep&&W.mouth!='dummy'?'smile':W.mouth;
 const rad=pts.map((_,i)=>r*(i==0?1.02:i<3?1.06:mix(1.05,.34,Math.pow((i-2)/(n-3),2)))*(1+(W.fat-1)*Math.sin(Math.PI*Math.min(1,i/(n-1)*1.15))));const f=V(...dir).normalize(),X=V(0,1,0).cross(f).normalize(),Y=V().crossVectors(f,X),M=new T.Matrix4().makeBasis(X,Y,f).setPosition(...H);
 const curveM=(k,w,y0,z0=1.14)=>u=>{const t=u/3-1;return[t*r*w,r*(y0+k*t*t),r*(z0-.22*t*t)]};
 stamp('kid2'+key+nm+(sleep?'z':''),()=>{const S=new Sculpt();S.tag='a';addBody(S,pts,rad,{sd,seg:.55,bulge:.19,face:1.1},r*.3);S.with(M,()=>{S.ell([0,0,r*.25],[r*1.02,r*.98,r*.92],r*.4);
   if(W.fat>1.1)for(const s of[-1,1])S.ell([s*r*.55,-r*.30,r*.72],[r*.36,r*.32,r*.32],r*.2);
   if(mo=='wow')S.ell([0,-r*.30,r*1.10],[r*.46,r*.36,r*.5],r*.12,true,'throat');
   else if(mo=='grin'){const g=curveM(.26,.62,-.44);for(let i=0;i<6;i++)S.cap(g(i),g(i+1),r*.15,r*.15,r*.06,true,'throat')}
   else if(mo=='lips'){const g=curveM(.14,.30,-.36,1.13);S.tag='lip';for(let i=0;i<6;i++)S.cap(g(i),g(i+1),r*.13,r*.13,r*.05);S.tag='a';for(let i=0;i<6;i++)S.cap([g(i)[0]*1.1,g(i)[1],g(i)[2]+r*.12],[g(i+1)[0]*1.1,g(i+1)[1],g(i+1)[2]+r*.12],r*.035,r*.035,r*.03,true,'throat')}
   else if(mo!='dummy'){const g=curveM(mo=='sulk'?-.24:.24,.46,mo=='sulk'?-.30:-.44);for(let i=0;i<6;i++)S.cap(g(i),g(i+1),r*.055,r*.055,r*.08,true,'throat')}
   if(W.wrinkle)for(const y of[.80,.92])for(let i=0;i<5;i++)S.cap([(i/2.5-1)*r*.5,r*y,r*.72],[((i+1)/2.5-1)*r*.5,r*y,r*.72],r*.03,r*.03,r*.05,true,'none')});
  const wp=wormPaint(sd,{k:.1/r*.8,...c3});return S.mesh({h:r*.13,tris,paint:(t,...q)=>t=='lip'?col('#c8142c'):wp(t,...q),cav:.6,hot:[.62,.22,.20],err:.004})},'satin');
 withM(M,()=>{const E=r*.30*W.eye,ld=sleep?1:W.lid||0;for(const s of[-1,1])at([s*r*.40,r*.42,r*.86],[-8,s*14,0],()=>{if(ld<1&&nm!='ramona')EYE(E,look);if(ld>0){const lc=vary(col(W.lidC||W.a),.05);if(ld==1){geo('satin',new T.SphereGeometry(E*1.04,10,7),lc);T3('cloth',[[-E*.9,-E*.10,E*.56],[0,-E*.42,E*1.0],[E*.9,-E*.10,E*.56]],E*.09,[.03,.01,.02])}else geo('satin',new T.SphereGeometry(E*1.16,10,5,0,6.2832,0,Math.PI*mix(.2,.6,ld)).rotateX(.45),lc)}});
  if(mo=='wow')for(let i=0;i<7;i++){const a=i/7*6.2832+.3;at([Math.cos(a)*r*.38,-r*.30+Math.sin(a)*r*.29,r*1.02],[0,0,a*57.3-90],()=>tooth(r*.17,r*.14))}
  if(mo=='grin')for(const x of[-.34,.08,.24])at([x*r,-r*(.33-.2*x*x),r*(1.12-.4*x*x)],[-8,0,0],()=>tooth(r*.26,r*.22));if(mo=='smile'&&!sleep)for(const x of[-.08,.09])at([x*r,-r*.42,r*1.12],[-6,0,0],()=>tooth(r*.22,r*.16));
  if(mo=='dummy'){geo('satin',new T.SphereGeometry(r*.30,12,8).scale(1.1,.8,.3).translate(0,-r*.36,r*1.10),col('#48a8a0'));at([0,-r*.44,r*1.24],[0,0,0],()=>geo('satin',new T.TorusGeometry(r*.17,r*.045,6,14),col('#e8b84a')))}
  W.wear?.(r);if(sleep)at([r*.62,-r*.02,r*1.02],[0,0,0],()=>0);wear?.(r)})};
export const kidFez=(tilt=8)=>r=>at([0,r*.86,-r*.05],[-10,0,tilt],()=>fez(r*.62,r*.86,undefined,{side:tilt>0?-1:1}));

// ---------- Grandma. World-size worm, about 60 cm thick, head at the origin of her own frame looking along +z
/** hair of cold noodles, wound on curlers */
const curler=(r,l,c)=>{at([-l/2,0,0],[0,0,-90],()=>{lathe('satin',[[.001,0],[r*.5,0],[r*.62,l*.02],[r*.62,l*.98],[r*.5,l],[.001,l]],c,{seg:14})});const n=5;for(let i=0;i<n;i++){const x=(i/(n-1)-.5)*l*.72;at([x,0,0],[0,90+rnd(-6,6),0],()=>geo('satin',new T.TorusGeometry(r*.86,l*.085,5,14),vary(col('#e6c06a'),.16)))}};
const basis=(p,n)=>new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0,0,1),V(...n).normalize())).setPosition(...p);
/** rolled lips along a curve, open in the middle. u 0..12 */
const mouthS=(S,R,m,{up=.055,lo=.075,gap=.045,ru=.060,rl=.078}={})=>{S.tag='lip';for(let i=0;i<12;i++){const w=u=>.45+.55*Math.sin(Math.PI*u/12),o=(u,d,z)=>{const q=m(u);return[q[0]*R,(q[1]+d*w(u))*R,(q[2]+z)*R]};S.cap(o(i,up+gap*.5,0),o(i+1,up+gap*.5,0),R*ru*w(i),R*ru*w(i+1),R*.035);S.cap(o(i,-lo-gap*.4,.01),o(i+1,-lo-gap*.4,.01),R*rl*w(i),R*rl*w(i+1),R*.035)}S.tag='a';for(let i=1;i<11;i++){const g=u=>{const q=m(u);return[q[0]*R*.94,q[1]*R,(q[2]+.03)*R]},w=u=>Math.sin(Math.PI*u/12);S.cap(g(i),g(i+1),R*gap*w(i)+.003,R*gap*w(i+1)+.003,R*.03,true,'throat')}};
const groove=(S,R,f,n,r=.016,k=.05)=>{const h=u=>{const q=f(u);return S.hit([q[0]*R,q[1]*R,R*3],[0,0,-1],R*5).p};const P=[...Array(n+1)].map((_,i)=>h(i));for(let i=0;i<n;i++){const w=.35+.65*Math.sin(Math.PI*(i+.5)/n);S.cap(P[i],P[i+1],R*r*w,R*r*w,R*k,true,'none')}};
const elder=(R,wp,{lip='#a8142a',blush='#c83a34',shadow='#3c6a86',eyes=1}={})=>(t,p,n,e,h)=>{if(t=='lip')return col(lip).map(v=>v*(1+.25*noise(p[0]/R*14,p[1]/R*14,p[2]/R*14)));let c=wp(t,p,n,e,h);if(t=='throat')return c;const q=p.map(v=>v/R);for(const s of[-1,1]){const d=Math.hypot(q[0]-s*.62,q[1]+.12,q[2]-.80);c=lerpc(c,col(blush),sstep(.36,.05,d)*.50);const l=Math.hypot(q[0]-s*.38,(q[1]-.50)*1.5);if(eyes&&q[2]>.4)c=lerpc(c,col(shadow),sstep(.27,.10,l)*.6)}// liver spots
  const v=noise(q[0]*7+3,q[1]*7,q[2]*7);return lerpc(c,col('#8a4a28'),sstep(.52,.64,v)*.45)};
/** Grandma's head and body. pts[0] = head, she looks along +z */
export const grandma=({pts,rad,tris=30000,key='gran2'})=>{const H=pts[0],R=rad[0],m=u=>{const t=u/6-1;return[t*.40+.02,-.50+.15*t*t+.05*t,1.05-.24*t*t]};
 stamp(key,()=>{const S=new Sculpt();S.tag='a';addBody(S,pts,rad,{sd:11,seg:.40,bulge:.22,face:1.7},.03);S.at(H,[0,0,0],()=>{const E=(p,r,k,...o)=>S.ell(p.map(v=>v*R),r.map(v=>v*R),k*R,...o);
   E([0,.16,.0],[.90,.92,.88],.3);E([0,-.34,.26],[.92,.62,.72],.3);for(const s of[-1,1]){E([s*.58,-.50,.56],[.36,.36,.36],.16);E([s*.56,-.04,.74],[.29,.23,.24],.10);S.cap([s*R*.16,R*.68,R*.86],[s*R*.66,R*.62,R*.62],R*.085,R*.06,R*.10);E([s*.38,.32,.98],[.235,.20,.17],.08,true,'none')}
   E([0,-.84,.66],[.27,.17,.24],.14);E([0,.12,1.02],[.13,.24,.16],.10);E([0,-.04,1.16],[.20,.17,.19],.09);for(const s of[-1,1]){E([s*.15,-.08,1.10],[.10,.09,.11],.05);E([s*.085,-.17,1.20],[.04,.045,.05],.02,true,'nos')}
   mouthS(S,R,m);
   // years: bags, folds beside the mouth, crow's feet, forehead, a pucker above the lip
   for(const s of[-1,1]){for(const k of[0,1])groove(S,R,u=>{const t=u/3-1;return[s*(.38+t*.24),.08-k*.075+.07*t*t]},6,.017);groove(S,R,u=>[s*(.24+.30*Math.sin(u/8*1.6)),-.14-u*.075],8,.024,.07);for(let k=0;k<3;k++)groove(S,R,u=>[s*(.66+u*.045),.36+(k-1)*(.05+u*.035)],4,.012);groove(S,R,u=>[s*(.30+u*.03),-.72-u*.05],5,.018)}
   for(const y of[.80,.90,1.0])groove(S,R,u=>[(u/5-1)*.44,y-.05*Math.pow(u/5-1,2)+.014*Math.sin(u*1.7)],10,.016);for(let k=0;k<7;k++){const x=(k-3)*.088;groove(S,R,u=>[x*(1+u*.05),-.325-u*.035],2,.012,.03)}
   E([.30,-.70,.90],[.055,.05,.05],.02)});
  const wp=wormPaint(11,{k:.34,a:col('#c9845a'),b:col('#eab88a'),d:col('#7a3028')}),L=S.with?elder(R,wp):wp;return S.mesh({h:.0125,tris,paint:(t,p,n,e,h)=>L(t,[p[0]-H[0],p[1]-H[1],p[2]-H[2]],n,e,h),cav:.55,hot:[.55,.18,.16],err:.003,cw:.4})},'satin');
 at(H,[0,0,0],()=>{for(const s of[-1,1])at([s*R*.38,R*.31,R*.93],[4,s*9,0],()=>{ball('satin',R*.185,[.84,.79,.66],{seg:[18,14]});at([-s*.03*R,-R*.035,R*.158],[0,0,0],()=>{ball('satin',R*.080,col('#4a8a5a'),{s:[1,1,.5],seg:[14,10]});at([0,0,R*.022],[0,0,0],()=>ball('satin',R*.043,[.006,.006,.008],{s:[1,1,.6],seg:[10,8]}));at([R*.03,R*.03,R*.040],[0,0,0],()=>ball('satin',R*.014,[1,1,1],{seg:[6,5]}))});
   // heavy lids, painted, with lashes she bought
   geo('satin',new T.SphereGeometry(R*.202,20,10,0,6.2832,0,1.30).rotateX(.42).rotateZ(-s*.16),col('#3f7f96'));geo('satin',new T.SphereGeometry(R*.200,18,6,0,6.2832,0,.62).rotateX(Math.PI-.55),col('#c07a56'));for(let i=0;i<7;i++){const a=(i/6-.5)*2.0;tube('cloth',[[Math.sin(a)*R*.20,R*.02+R*.05*Math.cos(a),Math.cos(a)*R*.205],[Math.sin(a)*R*.255,R*(.075+.02*Math.cos(a)),Math.cos(a)*R*.27],[Math.sin(a)*R*.29,R*.15,Math.cos(a)*R*.30]],t=>R*.011*(1-.7*t),[.02,.01,.02],{sides:4,curve:true,seg:4})}});
  // brows of grey noodle
  for(const s of[-1,1])for(let i=0;i<3;i++)tube('satin',[[s*R*.14,R*(.70+i*.03),R*1.0],[s*R*.40,R*(.80+i*.025),R*.96],[s*R*.68,R*(.66+i*.03),R*.74]],R*.024,vary(col('#d8cba8'),.1),{sides:5,curve:true,seg:9});
  at([0,R*.14,R*1.32],[8,0,0],()=>specs(R*.76,R*.28,{dark:false,arm:R*1.0,sag:.015,bend:R*.26,th:R*.024}));for(const s of[-1,1])tube('metal',[[s*R*.70,R*.12,R*1.0],[s*R*1.02,-R*.35,R*.62],[s*R*1.06,-R*.85,R*.2],[s*R*.8,-R*1.0,-R*.3]],R*.014,col('#e0ac40'),{sides:5,curve:true,seg:16});
  for(const[u,l]of[[3.3,.13],[5.2,.15],[8.4,.12]]){const q=m(u);at([q[0]*R,(q[1]+.055)*R,(q[2]+.01)*R],[-6,q[0]*40,rnd(-9,9)],()=>tooth(R*l,R*.12,u==5.2?col('#f0b840'):undefined))}
  for(let i=0;i<3;i++)tube('cloth',[[R*.30,-R*.70,R*.95],[R*(.32+i*.02),-R*(.72+i*.03),R*1.06]],R*.006,[.1,.07,.06],{sides:3});
  // hair: a perm of cold noodles, a bun on top with a chopstick through it, two curlers she forgot
  const hc=col('#e6bd62');for(let i=0;i<34;i++){const k=(i+.5)/34,ph=Math.acos(1-1.02*k),th=i*2.39996;let y=Math.cos(ph),x=Math.sin(ph)*Math.cos(th),z=Math.sin(ph)*Math.sin(th);if(z>.62)continue;if(z>.2&&y<.55)continue;curl_([x*R*.95,R*.16+y*R*.96,z*R*.93],[x,y,z],R*.235,hc)}
  at([0,R*1.30,-R*.12],[0,0,0],()=>{for(let i=0;i<8;i++)at([0,0,0],[i*47,i*71,i*33],()=>{for(const o of[-.1,.1])geo('satin',new T.TorusGeometry(R*.30,R*.040,5,18).translate(0,0,o*R),vary(hc,.1))});tube('satin',[[-R*.62,R*.18,R*.1],[R*.62,-R*.10,-R*.06]],R*.032,col('#a8241c'),{sides:8});ball2([-R*.64,R*.185,R*.1],R*.055,col('#e0ac40'))});
  for(const[x,c]of[[-.34,'#d8407a'],[.36,'#3aa090']])at([x*R,R*.98,R*.60],[-34,x*30,0],()=>curler(R*.15,R*.42,col(c)));
  for(const s of[-1,1])at([s*R*.98,-R*.30,R*.34],[0,s*60,0],()=>{geo('metal',new T.TorusGeometry(R*.045,R*.012,6,14),col('#d9a63c'));at([0,-R*.15,0],[0,0,0],()=>dumpling(R*.13))})})};
/** Grandpa, who has been in the bath since spring. Head at 0, looks along +z, R = head radius */
export const foam=(P,sd=0)=>{for(const[p,r]of P)at(p,[rnd(360),rnd(360),0],()=>geo('satin',new T.IcosahedronGeometry(r,2),vary([.70,.80,.80],.06),{rough:r*.06,freq:4/r}))};
export const grandpa=(R,{tris=16000}={})=>{const m=u=>{const t=u/6-1;return[t*.52,-.44+.26*t*t,1.06-.30*t*t]};
 stamp('gramps',()=>{const S=new Sculpt();S.tag='a';addBody(S,[[0,0,0],[0,-.55*R,-.30*R],[0,-1.3*R,-.55*R],[0,-2.1*R,-.6*R]],[R*.9,R*.98,R*1.0,R*.9],{sd:17,seg:.40,bulge:.24,face:1.3},R*.1);const E=(p,r,k,...o)=>S.ell(p.map(v=>v*R),r.map(v=>v*R),k*R,...o);
  E([0,.10,0],[.92,1.0,.88],.3);E([0,-.40,.30],[.95,.58,.70],.3);for(const s of[-1,1]){E([s*.60,-.14,.76],[.34,.27,.26],.12);S.cap([s*R*.12,R*.62,R*.92],[s*R*.70,R*.58,R*.62],R*.11,R*.08,R*.10);E([s*.40,.28,.98],[.26,.22,.16],.08,true,'none')}
  E([0,.02,1.18],[.27,.25,.28],.12);for(const s of[-1,1])E([s*.12,-.16,1.26],[.055,.05,.06],.02,true,'nos');E([0,-.86,.66],[.32,.18,.26],.14);
  mouthS(S,R,m,{up:.045,lo:.055,gap:.11,ru:.045,rl:.06});for(const s of[-1,1]){groove(S,R,u=>[s*(.30+.36*Math.sin(u/8*1.6)),-.12-u*.06],8,.026,.07);for(let k=0;k<3;k++)groove(S,R,u=>[s*(.70+u*.04),.34+(k-1)*(.06+u*.035)],4,.016)}for(const y of[.76,.88])groove(S,R,u=>[(u/5-1)*.52,y+.02*Math.sin(u*1.7)],10,.02);
  const wp=wormPaint(17,{k:.13,a:col('#cf7a58'),b:col('#f0b48c'),d:col('#7a2c26')}),L=elder(R,wp,{lip:'#b05a4a',blush:'#d83a28',eyes:0});return S.mesh({h:R*.036,tris,paint:L,cav:.5,hot:[.55,.18,.16],err:.012,cw:.4})},'satin')};
/** a pleated dumpling, r wide, sitting at 0 */
export const dumpling=(r,c=col('#e8cf9c'))=>{surf('satin',22,7,(u,v)=>{const a=-u*6.2832,q=v<.72?Math.sin(Math.pow(v/.72,.7)*2.2)/.81:mix(1*Math.sin(2.2)/.81,.16,Math.pow((v-.72)/.28,.7)),f=1+.10*Math.cos(a*11)*sstep(.35,.9,v);return[Math.cos(a)*r*q*f,r*(v*1.25-.45),Math.sin(a)*r*q*f]},c,{shade:(u,v)=>.78+.22*Math.cos(u*69)*v+.1});};
/** a long stretch of plain worm: part of Grandma that is somewhere else */
export const tailBody=(key,pts,rad,tris=15000)=>stamp(key,()=>{const S=new Sculpt();S.tag='a';addBody(S,pts,rad,{sd:14,seg:.42,bulge:.21},.03);return S.mesh({h:.021,tris,paint:wormPaint(11,{k:.34}),cav:.4,hot:[.62,.22,.20],err:.005,cw:.3})},'satin');
