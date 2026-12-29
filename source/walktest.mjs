// node walktest.mjs   walks every route on the collision mesh of the .glb, as a person and as the dog
import fs from 'fs';import {Vector3} from 'three';import {collider,step} from './walk.mjs';
const b=fs.readFileSync(new URL('../SM_D_ghoodles.glb',import.meta.url)),jl=b.readUInt32LE(12),J=JSON.parse(b.subarray(20,20+jl)),bin=b.subarray(28+jl);
const rd=a=>{const A=J.accessors[a],v=J.bufferViews[A.bufferView],n=A.count*{SCALAR:1,VEC3:3}[A.type],o=(v.byteOffset||0)+(A.byteOffset||0);return Array.from({length:n},(_,i)=>A.componentType==5126?bin.readFloatLE(o+i*4):A.componentType==5125?bin.readUInt32LE(o+i*4):bin.readUInt16LE(o+i*2))};
const pr=J.meshes.find(m=>m.name=='SM_D_ghoodles_col').primitives[0],col=collider({p:rd(pr.attributes.POSITION),i:rd(pr.indices)});
const E=.17,U=3.3,A=6.2,s1=[[-.9,0,E],[-.95,-.72,E],[-1.6,-.72,E],[-5.95,-.72,U]],s2=[...s1,[-6.15,.30,U],[-.95,.25,U],[-.95,-.72,U],[-5.95,-.72,A]],s3=[...s2,[-6.2,-.1,A],[-5.6,.22,A],[-4.3,.10,A],[-3.3,.45,A]],routes={
 'street, round the vat, Witty':[[4.5,0,0],[-.9,0,E],[-1.6,.9,E],[-1.5,2.4,E],[-1.6,3.7,E],[-1.5,1.2,E],[-3.0,.75,E],[-4.2,1.0,E]],
 'inspector, back door, yard':[[-.9,0,E],[-1.6,.6,E],[-4.5,.55,E],[-5.35,.35,E],[-6.1,1.2,E],[-6.05,2.7,E],[-7.0,3.05,E],[-8.4,3.05,0],[-9.2,5.0,0],[-12.6,4.6,0]],
 'stairs, heads to let, low table':[...s1,[-6.15,.30,U],[-5.6,.42,U],[-3.62,.55,U],[-3.68,2.4,U],[-3.0,3.15,U],[-2.0,3.3,U],[-1.6,3.5,U],[-3.7,3.0,U],[-5.2,2.85,U],[-6.4,2.2,U]],
 'all the way up, departures':[...s3,[-2.0,.9,A],[-.8,1.2,A],[-.75,2.8,A],[-1.7,3.3,A],[-2.7,3.3,A],[-3.5,3.1,A]],
 'postcards':[...s3,[-2.0,.9,A],[-1.0,.0,A]],
 'round the house':[[4.5,0,0],[3,5.5,0],[2.0,8.7,0],[-7.5,8.9,0],[-12.8,8.4,0],[-13.0,4.2,0],[-13.2,-1.5,0],[-8.5,-5.6,0],[-3,-5.6,0],[2.8,-4.4,0],[4.5,0,0]]};
let bad=0;for(const[who,r,h]of[['person',.24,1.7],['dog',.17,.33]])for(const n in routes){const R=routes[n],f=new Vector3(R[0][0],R[0][2]??(R[0][0]>0?0:E),R[0][1]);let ok=true;for(const[x,z,y]of R.slice(1)){let last=1e9,stuck=0;for(let i=0;i<900;i++){const dx=x-f.x,dz=z-f.z,d=Math.hypot(dx,dz);if(d<.12)break;const s=Math.min(.05,d);step(col,f,dx/d*s,dz/d*s,r,h);if(last-d<.002)stuck++;else stuck=0;last=d;if(stuck>40)break}
 if(Math.hypot(x-f.x,z-f.z)>.2||Math.abs(f.y-y)>.06){ok=false;console.log('  STOPPED',who,n,'wanted',x,z,y,'at',f.x.toFixed(2),f.z.toFixed(2),f.y.toFixed(2));break}}if(!ok)bad++;console.log(ok?'ok  ':'FAIL',who,'-',n)}
console.log(bad?bad+' routes failed':'all routes walkable');
