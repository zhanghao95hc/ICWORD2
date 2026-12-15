// x runs east, z runs south. Visual decks and the walkable surface share the same coordinates.
export const X=x=>(x-800)/90,Z=y=>(y-530)/49;
export const screen=(x,z)=>({x:x*90+800,y:z*49+530});
const deck=(l,n,r,b,h=0,mat='stone',end=h)=>({l,n,r,b,h,mat,end});
const stair=(l,n,r,b,h,end=0,mat='brick')=>deck(l,n,r,b,h,mat,end);
const room=clock=>({tiles:[
  deck(-6,-6,6,3,0,clock?'walnut':'indigo'),stair(-1.65,3,1.65,5,0,-.9,'wood'),deck(-4,5,4,8,-.9,'wood')],
  blocks:[...(clock?[[-.73,-4.55,.73,-3.12]]:[[-1.2,.42,-.71,1.86],[.71,.42,1.2,1.86]]),[-6,-6,6,-4.52],[-5.8,-2.5,-2.2,-.77],[1.84,-3.12,5.89,-1.68],[-6,1.6,-3.8,3],[4.3,1.58,6,3]]});
export const maps={
 quay:{
  tiles:[
    deck(-13,-3,13,5,0,'stone'), deck(-2,5,2,10.6,0,'wood'), deck(2,7.4,7.6,10.6,0,'wood'),
    deck(-7.6,7.4,-2,10.6,0,'wood'),deck(-6.1,5,-3.85,7.4,0,'wood'),deck(3.85,5,6.1,7.4,0,'wood'),
    deck(-13,-5,-9,-3),deck(9,-5,13,-3),
    stair(-2.22,-8,2.22,-3,2.4),stair(-12.7,-8,-9.25,-5,2.4),stair(9.25,-8,12.7,-5,2.4),
    deck(-13,-14,13,-8,2.4,'cobble'),
    stair(-5.6,-17,-2.35,-14,3.9,2.4),
    deck(-9,-21,1,-17,3.9,'moss')],
  blocks:[[-8.95,-3,-2.35,-2.15],[2.35,-3,8.95,-2.15],[-12.05,-1.05,-8.85,.51],
          [-8.35,1.77,-6.04,3.29],[6.37,.38,8.65,2.13],[10.2,2.4,13,5],[-13,3.55,-10.12,5],
          [-7.55,9.62,-5.88,10.6],[-1.3,-12.16,1.22,-9.91],[-12.86,-14,-8.89,-13.23],[2.95,-14,9.3,-13.23],
          [-8.7,-21,-6.24,-19.21],[5.78,9.58,7.6,10.6]]},
 lab:{tiles:[deck(-9.27,-4,9.27,4,0,'walnut'),stair(-1.3,4,1.3,6.75,0,-1.4,'wood'),
             deck(-9,6.75,8.75,11,-1.4,'walnut'),stair(-4.55,4,-2.38,6.75,0,-1.4,'wood')],
      blocks:[[-9.27,-4,9.27,-3.14],[-9.27,-4,-3.01,-1.12],[-.15,-4,2.62,-1.32],[6,-4,9.27,-1.12],
              [-9,6.75,-4.9,7.46],[.17,1.55,2.21,2.31],[3.5,6.75,8.75,7.46],[-4.4,9.91,-2.5,11],[2,9.8,5.5,11]]},
 vault:{tiles:[deck(-10,-3.38,10,3.38,0,'slate'),stair(-10,3.38,-7.9,6.1,0,-1.5,'brass'),
                stair(7.9,3.38,10,6.1,0,-1.5,'brass'),deck(-10,6.1,10,9.4,-1.5,'wood'),
                deck(-1.55,3.38,1.55,6.1,0,'slate',-1.5),deck(-2,9.4,2,11.5,-1.5,'indigo')],
        blocks:[[-10,-3.38,10,-2.2],[-6.15,-3,-3.55,-1.69],[3.55,-3,6.15,-1.69],
          [-6.9,2.32,-1.85,3.38],[1.85,2.32,6.9,3.38],[-1.14,8.42,1.14,9.4]]},
 pass:{tiles:[
    deck(-12,-2,-5,8,0,'moss'),deck(5,-2,12,8,0,'moss'),
    deck(-5,4.55,5,7.22,0,'wood'),deck(-1.82,1.04,1.82,4.55,0,'indigo'),
    stair(-10.8,-6,-7.5,-2,2.1,0,'moss'),stair(6.72,-6,9.93,-2,2.1,0,'moss'),
    deck(-12,-11,-4,-6,2.1,'moss'),deck(4,-11.5,12,-6,2.1,'moss'),
    deck(-4,-9.59,4,-6.44,2.1,'wood'),stair(-1.45,-12.55,1.45,-9.59,3.55,2.1,'moss'),
    deck(-3.6,-16,3.6,-12.55,3.55,'moss')],
    blocks:[[-.78,1,.78,1.89],[-12,-2,-11,2.4],[-6.6,-2,-5,.8],[5,-2,6.49,.14],[10.24,-2,12,-.43],
            [-12,5.63,-9.73,8],[9.73,5.1,12,8],[-8.2,-10.3,-7.24,-9.43],[-12,-11,-10.17,-8.4],[9.9,-11.5,12,-9.68],[-3.6,-16,3.6,-15.17]]},
 spire:{tiles:[deck(-9.7,0,9.7,8,0,'slate'),stair(-2.95,-4,2.95,0,1.8,0),
        deck(-8,-8,8,-4,1.8,'slate'),stair(-5.96,-11,-3,-8,3.4,1.8),stair(3,-11,5.96,-8,3.4,1.8),
        deck(-7.2,-15.6,7.2,-11,3.4,'slate'),stair(-1.59,-11,1.59,-8,3.4,1.8,'indigo')],
        blocks:[[-9.7,0,-5.9,1.12],[5.9,0,9.7,1.12],[4.42,-8,7,-6.4],[-2,-15.6,2,-14.5]]},
 bay:{
  tiles:[deck(-10,6,10,11,0,'stone'),deck(-2,11,2,13.5,0,'wood'),
    ...[-1,1].flatMap(k=>[
      stair(k*6-1.46,2,k*6+1.46,6,1.6,0,'moss'),
      deck(k*6-4,-3,k*6+4,2,1.6,'mosaic'),
      stair(k*5-1.38,-7,k*5+1.38,-3,3.35,1.6,'moss')]),
    deck(-2,-.92,2,1.52,1.6,'wood'),deck(-9.5,-12,9.5,-7,3.35,'stone')],
  blocks:[[-9.95,6,-7.6,7.1],[7.6,6,9.95,7.1],[-9.9,-3,-7.02,-1.65],[7.02,-3,9.9,-1.65],
    [-9.5,-12,9.5,-11.23],[-7.82,-11.24,-5.56,-10.31],[-1.65,-11.25,1.65,-10.04],[-9.85,10,-6.6,11],[6.6,10,9.85,11]]},
 lane:{
  tiles:[deck(-10,7,10,12,0,'indigo'),stair(5.32,3,8.35,7,1.75,0,'brass'),
    deck(-10,-2,10,3,1.75,'slate'),stair(-8.35,-6,-5.32,-2,3.5,1.75,'brass'),
    deck(-10,-11,10,-6,3.5,'indigo')],
  blocks:[[-10,7,4.55,7.93],[-10,10.99,-8.2,12],[8.2,10.99,10,12],[-4.55,-2,10,-1.07],
    [-10,-11,10,-10.12],[-7.82,-10.12,-5.56,-9.45],[-1.42,-10.12,1.42,-9.32]]},
 hall:{
  tiles:[deck(-7,-5.4,7,1.4,0,'walnut'),stair(-2,1.4,2,3.6,0,-1.08,'wood'),deck(-6,3.6,6,7.2,-1.08,'indigo')],
  blocks:[[-7,-5.4,7,-3.58],[-6.73,-2.3,-3.12,-.62],[3.12,-2.3,6.73,-.62],[-6,3.6,-4.4,5],[4.4,3.6,6,5]]},
 model:{
  tiles:[deck(-7.8,-5,7.8,-.6,1.65,'indigo'),stair(-5.6,-.6,-3,2.6,1.65,0,'brass'),stair(3,-.6,5.6,2.6,1.65,0,'brass'),
         deck(-8,2.6,8,6.8,0,'slate'),stair(-1.8,6.8,1.8,10,0,-1.65,'brass'),deck(-7,10,7,14.5,-1.65,'walnut')],
  blocks:[[-7.8,-5,7.8,-4.48],[-2.36,-4.5,2.36,-2.72],[-2.34,2.6,2.34,4.19],[-7,10,-3.22,11.48],[3.22,10,7,11.48]]},
 clock:room(true), customs:room(false)
};
// Closed and open routes share the same bridge edge splits. The far landing
// is included only when it can be reached, including on the chart and snap.
const banks=maps.pass.tiles;
const connected=banks.concat([
  {...deck(12,2.63,15.6,4.83,0,'indigo'),moving:true},
  {...deck(15.6,1.95,18.3,5.36,0,'moss'),moving:true}
]);
maps.pass.tiles=connected;
export function setBridge(down){
  const next=down?connected:banks;
  if(maps.pass.tiles===next)return;
  maps.pass.tiles=next;grid.delete('pass')
}
const inside=({l,n,r,b},x,z)=>x>=l-1e-7&&x<=r+1e-7&&z>=n-1e-7&&z<=b+1e-7;
export const height=(tile,z)=>tile.h+(tile.end-tile.h)*(z-tile.n)/(tile.b-tile.n);
// Match the local tread under each walker, blending into the landing on either side.
export function strideLength(name,x,z,dirZ,runMix){
  const flat=1.38+.5*runMix;
  let length=flat;
  for(const t of maps[name].tiles){
    if(t.h===t.end||x<t.l||x>t.r)continue;
    const ratio=Math.max(0,1-Math.max(0,t.n-z,z-t.b)/.67);
    const tread=(t.b-t.n)/Math.ceil(Math.abs(t.h-t.end)/.158);
    const desired=Math.min(flat,tread*2*(1+runMix)/Math.max(.01,Math.abs(dirZ)));
    length=Math.min(length,flat+(desired-flat)*ratio*ratio*(3-2*ratio));
  }
  return length;
}
export function ground(name,x,z){
  const t=maps[name]?.tiles.find(t=>inside(t,x,z));
  return t?height(t,z):0
}
export function walkable(name,x,z){
  const m=maps[name];
  if(m.blocks.some(([l,n,r,b])=>x>=l-.21&&x<=r+.21&&z>=n-.21&&z<=b+.21))return false;
  for(const [dx,dz] of margins)if(!m.tiles.some(t=>inside(t,x+dx,z+dz)))return false;
  return true
}
const margins=[[0,0],[.25,0],[-.25,0],[0,.25],[0,-.25]];
// Split the segment at every possible change of walkable region. This also catches
// short clips at inside corners that uniformly spaced samples can skip.
const splits={};
for(const [key,m] of Object.entries(maps)){
  const xs=new Set(),zs=new Set();
  for(const {l,n,r,b} of m.tiles)for(const v of [-.25,0,.25]){
    xs.add(l+v);xs.add(r+v);zs.add(n+v);zs.add(b+v)
  }
  for(const [l,n,r,b] of m.blocks){xs.add(l-.21);xs.add(r+.21);zs.add(n-.21);zs.add(b+.21)}
  splits[key]=[[...xs],[...zs]]
}
export function clear(name,x,z,u,v){
  if(!walkable(name,u,v))return false;
  const d=u-x,e=v-z,[xs,zs]=splits[name],ts=[0,1];
  if(d)for(const a of xs){const t=(a-x)/d;if(t>0&&t<1)ts.push(t)}
  if(e)for(const a of zs){const t=(a-z)/e;if(t>0&&t<1)ts.push(t)}
  ts.sort((a,b)=>a-b);
  for(let i=1;i<ts.length;i++){
    const t=(ts[i-1]+ts[i])*.5;
    if(!walkable(name,x+d*t,z+e*t))return false
  }
  return true
}
// 25 cm nav lattice, with legal diagonal steps. Smooth the resulting route against the actual geometry.
const grid=new Map(),di=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];
function network(name){
  if(grid.has(name))return grid.get(name);
  const p=[],idx=new Map(),key=(x,z)=>z*512+x;
  const ts=maps[name].tiles;
  for(let i=Math.floor(Math.min(...ts.map(t=>t.l))*4);i<=Math.max(...ts.map(t=>t.r))*4;i++)
    for(let j=Math.floor(Math.min(...ts.map(t=>t.n))*4);j<=Math.max(...ts.map(t=>t.b))*4;j++){
      if(!walkable(name,i/4,j/4))continue;
      idx.set(key(i,j),p.length);p.push({x:i/4,z:j/4,edges:[]})
    }
  for(const v of p)for(const [i,j] of di){
    const u=idx.get(key(4*v.x+i,4*v.z+j));
    if(u!==undefined&&clear(name,v.x,v.z,p[u].x,p[u].z))v.edges.push([u,i*j?Math.SQRT2:1])
  }
  grid.set(name,p);return p
}
function nearest(p,x,z){
  let dist=Infinity,k=0;
  for(let i=0;i<p.length;i++){
    const d=(p[i].x-x)**2+(p[i].z-z)**2;
    if(d<dist){dist=d;k=i}
  }
  return k
}
export function snap(name,x,z){
  if(walkable(name,x,z))return screen(x,z);
  const p=network(name),v=p[nearest(p,x,z)];return screen(v.x,v.z)
}
export function route(name,start,end){
  const x=X(start.x),z=Z(start.y),tx=X(end.x),tz=Z(end.y);
  if(clear(name,x,z,tx,tz))return [screen(tx,tz)];
  const p=network(name),src=nearest(p,x,z),dst=nearest(p,tx,tz),prev=new Int32Array(p.length).fill(-1);
  const cost=new Float64Array(p.length).fill(Infinity),done=new Uint8Array(p.length),open=new Map([[src,0]]);
  cost[src]=0;
  while(open.size){
    let cur,best=Infinity;
    for(const [i,f] of open)if(f<best){cur=i;best=f}
    if(cur===dst)break;
    open.delete(cur);done[cur]=1;
    for(const [i,d] of p[cur].edges){
      const next=cost[cur]+d;
      if(done[i]||next>=cost[i])continue;
      cost[i]=next;prev[i]=cur;open.set(i,next+Math.hypot(p[i].x-p[dst].x,p[i].z-p[dst].z)*4);
    }
  }
  if(!Number.isFinite(cost[dst]))return [];
  const chain=[{x:tx,z:tz}];
  for(let k=dst;k!==-1;k=prev[k])chain.push(p[k]);
  const result=[];
  let here={x,z};
  while(chain.length){
    const i=chain.findIndex(v=>clear(name,here.x,here.z,v.x,v.z));
    if(i<0)return [];
    here=chain[i];result.push(screen(here.x,here.z));chain.length=i;
  }
  return result
}
