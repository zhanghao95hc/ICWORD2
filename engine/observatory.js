import * as T from 'three';
import {TAU,PI} from './materials.js';
const gold=0xd59d58,bronze=0x855034,iron=0x233144;
// Recessed bond wires run from the silicon die out to the rotating clock. Static metalwork
// shares the architecture's material batches. A single analytic pass lights the traces.
export function observatory(a,stage){
  const uniforms={time:{value:0},charge:{value:0},tide:{value:new T.Color(0x2adfff)}};
  stage.material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,uniforms);
    shader.vertexShader='varying vec3 floorPoint;\n'+shader.vertexShader.replace('#include <project_vertex>',
      '#include <project_vertex>\n floorPoint=(modelMatrix*vec4(transformed,1.)).xyz;');
    shader.fragmentShader='varying vec3 floorPoint; uniform float charge,time; uniform vec3 tide;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec2 q=floorPoint.xz;
      float r=length(q);
      float a=atan(q.y,q.x);
      float s=sin(q.x*3.4+cos(q.y*1.7+time*.68)+time*.72);
      float c=cos(q.y*3.8+sin(q.x*1.2-time*.75));
      float ray=pow(max(.0,1.-abs(s+c*.77)),3.);
      float ripple=smoothstep(.68,1.,cos(r*4.9-time*1.57+.15*s));
      float mask=smoothstep(1.6,3.2,r);
      float spokes=pow(max(cos(a*16.),0.),18.);
      float line=1.-smoothstep(.017,.044,min(abs(r-2.08),abs(r-4.82)));
      float ticks=smoothstep(.53,.73,cos(64.*a));
      float trace=(line*(.24+ticks*.63)+spokes*.22*mask)*(.26+.74*pow(.5+.5*cos(a*4.-time*1.32),8.));
      float gloss=pow(max(0.,-q.y*.09+.68),4.)*.13;
      outgoingLight=outgoingLight*(.68+.13*ray)+tide*(trace*(.62+.84*charge)+.019*ray+.033*ripple*mask+gloss*ray);
      #include <opaque_fragment>`)
  };
  a.tide=uniforms;
  for(const r of [1.72,1.89,2.27,4.49,4.66,6.74,8.99])a.hoop(0,.018,0,r,.022,r===1.89||r===4.49?bronze:gold,PI/2);
  const polar=(r,angle,w,h,d,c)=>a.box(Math.cos(angle)*r,.023,Math.sin(angle)*r,w,h,d,c,[0,-angle,0],[1,1],0xffffff,false);
  for(let i=0;i<128;i++){
    const angle=TAU*i/128,long=i%8===0;
    polar(4.57,angle,long?.32:.145,.018,long?.052:.022,gold);
    if(i%2===0)polar(2.18,angle,long?.19:.087,.022,.025,long?gold:bronze);
    if(!long)continue;
    polar(5.62,angle,6.52,.018,.028,bronze);
    polar(3.05,angle+.049,1.12,.017,.016,gold);
    polar(3.05,angle-.049,1.12,.017,.016,gold);
    for(const r of [2.4,4.57,6.73]){
      const x=Math.cos(angle)*r,z=Math.sin(angle)*r,scale=r===4.57?.139:.091;
      a.cyl(x,.039,z,scale,.024,bronze,scale*1.15,8);
      a.cyl(x,.054,z,scale*.65,.024,gold,scale*.51,6);
    }
  }
  a.cyl(0,.014,0,1.63,.044,iron,1.63,64);
  a.cyl(0,.039,0,1.58,.023,bronze,1.58,64);
  a.cyl(0,.051,0,1.545,.025,0x13283a,1.545,64);
  a.hoop(0,.071,0,1.36,.017,gold,PI/2);
  for(let i=0;i<4;i++){
    const angle=PI*(.25+i*.5);
    for(let j=-4;j<=4;j++){
      const x=.85*Math.cos(angle)+j*.117*Math.sin(angle),z=.85*Math.sin(angle)-j*.117*Math.cos(angle);
      a.box(x,.072,z,.38+.05*(j%2),.017,.041,gold,[0,-angle,0])
    }
  }
  a.box(0,.077,0,1.94,.028,1.94,gold);
  a.floor(0,0,1.83,1.83,'chip',1,1,.114);
  // Nested railings and suspension lamps at two depths frame the sky above the parapet.
  for(const sign of [-1,1]){
    for(let i=0;i<8;i++){
      const u=sign*(.064+.197*i),x=Math.sin(u)*9.39,z=-Math.cos(u)*9.39;
      a.cyl(x,.42,z,.105,.82,'brass',.085,8);
      a.cyl(x,.82,z,.137,.108,gold,.068,8);
      a.cyl(x,.053,z,.16,.19,iron,.12,8);
      if(i===7)break;
      const u2=u+sign*.197,xx=Math.sin(u2)*9.39,zz=-Math.cos(u2)*9.39;
      for(const h of [.28,.7])a.beam([x,h,z],[xx,h,zz],.035,h>.5?gold:iron);
    }
  }
}
