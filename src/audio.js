// Four original scores. Schedule short phrases in audio time so the pulse stays even during map transitions.
const sound = (()=>{
  let ctx, master,echo, music, fx, step=0, next=0, track='tide',timer;
  const musicData={
    tide:{tempo:80, bass:[50,45,47,42,43,50,40,45],mel:[78,81,83,0,81,0,76,0,74,76,78,81,78,0,0,0, 71,74,78,81,83,85,81,0,78,0,76,74,73,0,0,0, 74,78,79,81,86,0,83,0,81,78,76,74,78,0,0,0, 76,79,83,86,85,0,81,0,76,78,81,73,74,0,0,0]},
    mist:{tempo:70,bass:[47,43,40,42,47,45,43,42],mel:[78,0,74,0,71,73,74,0,79,0,78,76,74,0,0,0, 71,0,76,0,83,0,79,0,78,0,73,0,70,0,0,0]},
    duel:{tempo:143,bass:[47,47,43,45,47,50,40,42],mel:[71,78,74,78,83,81,78,74,71,78,74,78,83,85,86,85, 83,79,74,71,74,79,83,86,85,81,76,73,76,81,85,88, 86,0,83,0,78,81,83,85,86,0,90,0,88,86,85,81, 83,79,76,71,79,76,83,79,78,73,78,82,85,82,78,73]},
    dawn:{tempo:89,bass:[50,43,47,45,50,43,45,50],mel:[74,78,81,86,90,0,88,86,83,0,81,79,78,0,0,0, 78,81,83,86,90,0,88,86,85,0,81,76,73,0,0,0, 74,0,78,81,86,0,90,93,91,0,86,83,79,81,83,86,85,81,76,73,76,81,85,88,86,0,81,78,74,0,0,0]}
  };
  function note(out,n,t,d,vol=.12,type='sine',atk=.012,end=0){
    if(!n||!ctx)return;
    const o=ctx.createOscillator(), g=ctx.createGain();
    o.type=type; o.frequency.value=440*2**((n-69)/12);
    if(end)o.frequency.exponentialRampToValueAtTime(end,t+d*.72);
    g.gain.setValueAtTime(.0001,t); g.gain.linearRampToValueAtTime(vol,t+atk);
    g.gain.exponentialRampToValueAtTime(.0001,t+d);
    o.connect(g).connect(out);o.start(t);o.stop(t+d+.02);
  }
  function tick(){
    if(!ctx||ctx.state!=='running')return;
    if(next<ctx.currentTime)next=ctx.currentTime+.02;
    const {tempo,bass,mel}=musicData[track],beat=30/tempo;
    while(next<ctx.currentTime+.19){
      const k=step%8,bar=Math.floor(step/8)%8, r=bass[bar],battle=track==='duel';
      const third=[40,47].includes(r)?3:4;
      if(k===0){
        for(const v of [r,r+third,r+7,r+12])note(music,v,next,beat*12,.035,'triangle',beat*1.4);
        note(music,r-12,next,beat*9,.145);
      }
      note(music,r+[0,7,12,third+12,19,third+12,12,7][k],next,beat*3.4,.077,'triangle');
      let n=mel[step%mel.length];
      if((step%128)<64||k%2===0){
        note(music,n,next,beat*4.3,.095,'sine',.035);
        if(n)note(music,n+12,next,beat*1.8,.019);
      }
      // Keep one common pulse across the district, but let each instrument
      // voice its own part. The backing track ducks during the real bell test.
      if(!battle&&track!=='dawn'){
        if(land==='quay'&&step%32===0){
          for(const [delay,d] of [[0,.18],[.24,.18],[.48,.18],[.88,.73]])
            note(music,r+24,next+delay,d,.056,'triangle',.006)
        }else if(land==='vault'&&k===0){
          note(music,r-12,next,beat*5,.072,'sine',.04,s.pump>=2?0:42)
        }else if(land==='lab'&&k%2===0){
          note(music,r+[19,16,14,12][k/2],next,.21,.048,'triangle',.006)
        }else if(land==='pass'&&k%4===0){
          note(music,r+12,next,.65,.06);
          note(music,r+19,next+(s.stage>=6?0:beat),.6,.067,'triangle')
        }else if(land==='clock'&&k%2===0){
          note(music,k%4===0?81:76,next,.105,.048,'triangle',.002)
        }
      }
      if(battle){
        note(music,r-12+(k%2?12:0),next,beat*1.8,.09,'triangle');
        if(!(k%2))note(music,48,next,.28,.235,'sine',.003,37);
        if(k%4===2)note(music,74,next,.11,.05,'triangle',.002,108);
      }
      next+=beat;step++;
    }
  }
  function start(){
    if(!window.AudioContext)return;
    if(!ctx){
      ctx=new AudioContext();master=ctx.createGain();music=ctx.createGain();fx=ctx.createGain();
      master.connect(ctx.destination);music.connect(master);fx.connect(master);
      echo=ctx.createDelay();echo.delayTime.value=.34;
      const loop=ctx.createGain();loop.gain.value=.21;
      music.connect(echo).connect(loop);loop.connect(echo);loop.connect(master);
      next=ctx.currentTime+.07;volume();timer=setInterval(tick,85);
    }
    if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  }
  function volume(){
    if(!ctx)return;
    master.gain.setTargetAtTime(opts.mute||document.hidden?0:.72,ctx.currentTime,.04);
    music.gain.setTargetAtTime(opts.music/100,ctx.currentTime,.08);
    fx.gain.setTargetAtTime(opts.fx/100,ctx.currentTime,.03);
  }
  function play(name,heavy=false){
    if(!ctx)return;
    const cue=({latch:[72,84,69,81,88],limit:[81,79,74,69,65],compensate:[60,67,76,72,72],handshake:[71,78,83,78,71],assertion:[77,77,82,89],centroid:[60,76,76,60,84],route:[68,75,82,87],zero:[67,79,67,79,72],fsm:[62,69,74,81,74],proof:[82,78,74,78,90],spectrum:[58,65,70,74,82],clamp:[60,72,67,60],fanout:[69,81,69,81,93],
      interleave:[72,79,74,81,76,83,88],chop:[62,74,69,81,74,86],buck:[55,62,67,74,79,86],
      crab:[64,43],fish:[67,62,51],cicada:[88,85,88],shell:[71,65,59],bridge:[62,74,61,74],sar:[82,75,79,77],phase:[70,71,70,70],edge:[60,84,84],gate:[84,72,60,48],
      edges:[81,69,88,76],dedup:[73,80,73,85],reserve:[50,57,62,69,74],pump:[58,65,70,77],switch:[79,67,79,91],supply:[62,69,74,78,81],
      jelly:[91,88,86,81],bug:[57,81,46,81],dragon:[46,51,58,63,70,75],ray:[74,67,62,55,50],analog:[60,79,86],digital:[76,64,88],sync:[64,71,76,83,90],guard:[59,66,78],block:[91,83,71],strike:[54,47],surge:[46,53,58,65,70],rescue:[62,69,81]})[name];
    if(cue){
      const edge=['edges','dedup','latch','handshake','sar','edge','switch','bug','gate','assertion','fsm','proof'].includes(name);
      cue.forEach((n,i)=>note(fx,n,ctx.currentTime+i*(heavy?.093:.061),edge?.083:.238,.082,edge?'triangle':'sine',.005));
      if(heavy)note(fx,35,ctx.currentTime,.67,.21,'triangle',.07,57);
      return
    }
    const seq=({ok:[79,86],nav:[81],door:[62,69,76,81],save:[78,81,86],error:[53,48],win:[74,78,81,86,90,93],break:[98,91,86,78],heal:[71,76,79,83],tick:[86],step:[41]})[name];
    if(name==='break'||name==='block')note(fx,58,ctx.currentTime,.29,.28,'triangle',.003,30);
    if(seq)seq.forEach((n,i)=>note(fx,n,ctx.currentTime+i*(name==='win'?.125:.055),name==='step'?.075:name==='nav'?.11:.6,name==='step'?.04:name==='nav'?.046:.115,'sine',.004));
    else{
      note(fx,name==='hit'?76:54,ctx.currentTime,.35,.22,'triangle',.005,40);
      note(fx,42,ctx.currentTime,.54,.26,'sine',.006,31);
    }
  }
  // Use the same keyed carrier and envelope for both pitches. Replace a
  // previous audition immediately, including notes scheduled in the future.
  let audition;
  function bell(hz){
    if(!ctx)return;
    const t=ctx.currentTime;
    if(audition){
      audition.gain.cancelScheduledValues(t);
      audition.gain.setTargetAtTime(0,t,.008);
    }
    music.gain.cancelScheduledValues(t);
    music.gain.setTargetAtTime(opts.music/100*(hz?.24:1),t,.03);
    if(!hz)return;
    music.gain.setTargetAtTime(opts.music/100,t+1.51,.14);
    audition=ctx.createGain();audition.connect(fx);
    for(const [offset,duration] of [[0,.12],[.24,.12],[.48,.12],[.88,.57]]){
      const carrier=ctx.createOscillator(),amp=ctx.createGain(),a=t+.018+offset;
      carrier.frequency.value=hz;
      amp.gain.setValueAtTime(0,a);
      amp.gain.linearRampToValueAtTime(hz===3000?.053:.074,a+.013);
      amp.gain.setTargetAtTime(.021,a+.022,.08);
      amp.gain.setValueAtTime(.021,a+duration-.025);
      amp.gain.linearRampToValueAtTime(0,a+duration);
      carrier.connect(amp).connect(audition);carrier.start(a);carrier.stop(a+duration+.01)
    }
  }
  return {start,play,volume,bell,set(t){if(t!==track){track=t;step=0;if(ctx)next=ctx.currentTime+.04}}};
})();
