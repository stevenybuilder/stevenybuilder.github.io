'use strict';
const $=s=>document.querySelector(s), ns='http://www.w3.org/2000/svg';
const colors={green:'#278574',amber:'#da8740',blue:'#386bb0',red:'#bf5356'};
function el(svg,tag,attrs={},text=''){const n=document.createElementNS(ns,tag);for(const[k,v]of Object.entries(attrs))n.setAttribute(k,v);if(text)n.textContent=text;svg.append(n);return n;}
function label(s,x,y,text,extra={}){return el(s,'text',{x,y,fill:'#5b626b','font-size':16,'font-family':'sans-serif',...extra},text);}
function line(s,x1,y1,x2,y2,extra={}){return el(s,'line',{x1,y1,x2,y2,stroke:'#e5e8eb',...extra});}
function path(s,points,color,width=3){return el(s,'path',{d:points.map((p,i)=>(i?'L':'M')+p.join(',')).join(' '),fill:'none',stroke:color,'stroke-width':width,'stroke-linejoin':'round'});}
async function data(name,fn){try{const r=await fetch('/assets/data/'+name+'.json');if(!r.ok)throw Error(r.status);fn(await r.json());}catch(e){console.error(name,e);const n=document.createElement('p');n.textContent='This interactive figure could not load. The downloadable data remains linked below.';n.className='figure-note';$('.post-body')?.append(n);}}
function replay(button,slider,draw,delay=500){let timer;button.onclick=()=>{if(timer){clearInterval(timer);timer=null;button.textContent='Replay';return;}slider.value=slider.min;draw();button.textContent='Pause';timer=setInterval(()=>{slider.value=Number(slider.value)+Number(slider.step||1);draw();if(+slider.value>=+slider.max){clearInterval(timer);timer=null;button.textContent='Replay';}},delay);};slider.oninput=()=>{clearInterval(timer);timer=null;button.textContent='Replay';draw();};}
if($('#dose-chart'))data('dose',d=>{const s=$('#dose-chart'),slider=$('#dose-step');function draw(){s.replaceChildren();const x=i=>70+i*96,y=v=>320-v*265;[0,.25,.5,.75,1].forEach(v=>{line(s,70,y(v),745,y(v));label(s,57,y(v)+5,v.toFixed(2),{'text-anchor':'end'});});label(s,405,382,'Image positions replaced',{'text-anchor':'middle','font-size':18});label(s,19,174,'Action progress R',{transform:'rotate(-90 19 174)','text-anchor':'middle','font-size':18});d.forEach((r,i)=>label(s,x(i),346,r.positions,{'text-anchor':'middle'}));const n=+slider.value;for(const[k,c]of[['selected',colors.green],['random',colors.amber]]){path(s,d.slice(0,n+1).map((r,i)=>[x(i),y(r[k])]),c);d.slice(0,n+1).forEach((r,i)=>el(s,'circle',{cx:x(i),cy:y(r[k]),r:4,fill:c}));}label(s,75,42,'Donor action projection',{'font-size':14});if(n===7)label(s,731,y(d[7].selected)-15,'0.773',{'text-anchor':'end',fill:colors.blue,'font-weight':'bold'});$('#dose-value').textContent=d[n].positions+' / 512';}draw();replay($('#dose-play'),slider,draw);});
if($('#probe-chart'))data('readable',d=>{const s=$('#probe-chart'),x=l=>55+l*20,y=a=>245-a*205;[0,.5,1].forEach(v=>{line(s,55,y(v),400,y(v));label(s,45,y(v)+5,Math.round(v*100)+'%',{'text-anchor':'end','font-size':14});});[0,4,8,12,17].forEach(v=>label(s,x(v),270,v,{'text-anchor':'middle'}));label(s,225,300,'Prefix layer',{'text-anchor':'middle'});line(s,55,y(.1),400,y(.1),{'stroke-dasharray':'4 4'});for(const[k,c]of[['INSTR',colors.amber],['IMG',colors.blue]])path(s,d.probes.filter(r=>r.segment===k).map(r=>[x(r.layer),y(r.accuracy)]),c);const b=$('#causal-chart');[['Text · all layers',d.causal['KV[INSTR]@all'],colors.amber],['Image · layers 12–17',d.causal['KV[IMG]@12-17'],colors.blue]].forEach(([t,v,c],i)=>{const yy=75+i*110;label(b,15,yy-12,t);el(b,'rect',{x:15,y:yy,width:290*v,height:30,fill:c,rx:2});label(b,Math.max(30,25+290*v),yy+22,v.toFixed(3),{'font-size':16});});label(b,155,300,'Action progress R',{'text-anchor':'middle'});});
if($('#geometry-chart'))data('geometry',d=>{const s=$('#geometry-chart'),palette=['#348a78','#d17a45','#4778ad','#aa67a0','#899549','#bd595b','#6d73b2','#549ba6','#9d7958','#999999'];const xs=d.points.map(p=>p.x),ys=d.points.map(p=>p.y),minx=Math.min(...xs),maxx=Math.max(...xs),miny=Math.min(...ys),maxy=Math.max(...ys);const scale=Math.min(690/(maxx-minx),330/(maxy-miny)),x=v=>400+(v-(minx+maxx)/2)*scale,y=v=>195-(v-(miny+maxy)/2)*scale;let mode='scene',active=null;function draw(){s.replaceChildren();label(s,400,419,'PC1 · 52.4% of variance',{'text-anchor':'middle'});label(s,20,205,'PC2 · 5.6%',{transform:'rotate(-90 20 205)','text-anchor':'middle'});d.points.forEach(p=>{const key=p[mode],dot=el(s,'circle',{cx:x(p.x),cy:y(p.y),r:3.5,fill:palette[key%10],opacity:active===null||active===key?.72:.07});el(dot,'title',{},'Scene '+p.scene+' · '+d.outcomes[p.outcome]);dot.onpointerenter=()=>{$('#geometry-info').textContent='Scene '+p.scene+' · '+d.outcomes[p.outcome];};});const legend=$('#geometry-legend');legend.replaceChildren();[...new Set(d.points.map(p=>p[mode]))].sort((a,b)=>a-b).forEach(k=>{const b=document.createElement('button');b.type='button';b.textContent=mode==='scene'?'Scene '+k:d.outcomes[k];b.style.borderColor=palette[k%10];b.setAttribute('aria-pressed',active===k);b.onclick=()=>{active=active===k?null:k;draw();};legend.append(b);});}for(const m of['scene','outcome'])$('#color-'+m).onclick=()=>{mode=m;active=null;for(const n of['scene','outcome'])$('#color-'+n).setAttribute('aria-pressed',n===m);draw();};draw();});
const videos=[...document.querySelectorAll('video[data-sync]')];
document.querySelectorAll('video[data-ambient]').forEach(v=>{v.playbackRate=Number(v.dataset.playbackRate||.5);v.tabIndex=0;v.setAttribute('aria-label','Robot rollout. Click or press Space to pause or resume.');const toggle=()=>v.paused?v.play().catch(()=>{}):v.pause();v.onclick=toggle;v.onkeydown=e=>{if(e.code==='Space'){e.preventDefault();toggle();}};if(!matchMedia('(prefers-reduced-motion: reduce)').matches)new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)v.play().catch(()=>{});else v.pause();}),{threshold:.2}).observe(v);});
if(videos.length){const play=$('#video-play'),slider=$('#video-time');let running=false;function pause(){videos.forEach(v=>v.pause());running=false;play.textContent='Play all four';}videos.forEach(v=>{v.playbackRate=Number(v.dataset.playbackRate||.5);v.addEventListener('ended',pause);});play.onclick=async()=>{if(running){pause();return;}if(videos[0].ended)videos.forEach(v=>v.currentTime=0);try{await Promise.all(videos.map(v=>v.play()));running=true;play.textContent='Pause all';}catch{pause();}};$('#video-reset').onclick=()=>{pause();videos.forEach(v=>v.currentTime=0);slider.value=0;};slider.oninput=()=>{videos.forEach(v=>v.currentTime=+slider.value);$('#video-step').textContent='Step '+Math.min(280,Math.round(+slider.value*60));};$('#video-speed').onchange=e=>videos.forEach(v=>v.playbackRate=+e.target.value);videos[0].ontimeupdate=()=>{slider.value=videos[0].currentTime;$('#video-step').textContent='Step '+Math.min(280,Math.round(videos[0].currentTime*60));if(running)videos.slice(1).forEach(v=>{if(Math.abs(v.currentTime-videos[0].currentTime)>.12)v.currentTime=videos[0].currentTime;});};document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});}
for(const id of['home-video','opening-video']){const v=$('#'+id);if(!v)continue;v.playbackRate=Number(v.dataset.playbackRate||.5);const button=$('#home-play');if(id==='home-video'&&button){button.onclick=()=>v.paused?v.play().catch(()=>{}):v.pause();v.onplay=()=>button.textContent='Pause';v.onpause=()=>button.textContent='Play';}if(!matchMedia('(prefers-reduced-motion: reduce)').matches)new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)v.play().catch(()=>{});else v.pause();}),{threshold:.35}).observe(v);}
if($('#trajectory-chart'))data('trajectories',d=>{const s=$('#trajectory-chart'),slider=$('#trajectory-step'),all=Object.values(d).flat(),xs=all.map(p=>p[0]),ys=all.map(p=>p[1]),lo=[Math.min(...xs),Math.min(...ys)],hi=[Math.max(...xs),Math.max(...ys)],scale=Math.min(650/(hi[0]-lo[0]),300/(hi[1]-lo[1]));function xy(p){return[400+(p[0]-(hi[0]+lo[0])/2)*scale,185-(p[1]-(hi[1]+lo[1])/2)*scale];}function draw(){s.replaceChildren();label(s,400,409,'Workspace X–Y · equal spatial scale',{'text-anchor':'middle'});for(const[k,c]of[['conflict',colors.red],['correct',colors.green],['state_live',colors.blue],['state_early',colors.amber]]){const pts=d[k].slice(0,+slider.value+1).map(xy);path(s,pts,c,2.5);const p=pts.at(-1);if(p)el(s,'circle',{cx:p[0],cy:p[1],r:5,fill:c});}$('#trajectory-value').textContent=slider.value;}draw();replay($('#trajectory-play'),slider,draw,25);});
const search=$('#post-search');if(search){function filter(){const q=search.value.toLowerCase();let count=0;document.querySelectorAll('[data-search]').forEach(n=>{n.hidden=!n.dataset.search.toLowerCase().includes(q);if(!n.hidden)count++;});$('.empty-state').style.display=count?'none':'block';}search.value=new URLSearchParams(location.search).get('q')||'';search.oninput=filter;filter();}

const theme = $('.theme');
if (theme) {
  const root = document.documentElement;
  function syncTheme(){
    theme.textContent = root.dataset.theme==='light'?'Dark':'Light';
    theme.setAttribute('aria-label', root.dataset.theme==='light'?'Use dark theme':'Use light theme');
  }
  theme.hidden = false;
  syncTheme();
  theme.onclick = () => {
    root.dataset.theme = root.dataset.theme==='light'?'dark':'light';
    try { localStorage.setItem('theme',root.dataset.theme); } catch {}
    syncTheme();
  };
}

document.querySelectorAll('.rover').forEach(button => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const rover = button.querySelector('.vehicle');
  const beam = button.querySelector('.beam');
  const hull=rover.querySelector('.hull'), jets=rover.querySelector('.exhaust');
  const arm=rover.querySelector('.reach-arm'), elbow=rover.querySelector('.elbow');
  const claw=rover.querySelector('.pincer');
  const stops = [...button.querySelectorAll('.relay')].map(node => ({
    node, x:+node.dataset.x, y:+node.dataset.y,
    ping:node.querySelector('.ping'), link:node.querySelector('.link')
  }));
  // Each leg ends with a short uplink, then a signal travels across the arc.
  const leg = 3100, duration = leg*stops.length;
  let time=motion.matches ? duration : 0;
  let previous=0, frame=0, visible=false, paused=true;
  let waiting=!motion.matches, hoveredAt=-Infinity;
  const ramp = t => Math.max(0,Math.min(1,t));
  const ease = t => t*t*(3-2*t);
  function draw(){
    let x=28;
    const target=stops[Math.min(stops.length-1,Math.floor(time/leg))];
    beam.setAttribute('opacity',0);
    for (const [i,stop] of stops.entries()){
      const t=time-i*leg;
      const travel=ease(ramp(t/1880));
      const endpoint=stop.x-30;
      x+=(endpoint-x)*travel;
      const progress=ramp((t-1890)/530);
      if(progress>0 && progress<1){
        beam.setAttribute('d', 'M'+(x+6)+' 47 L'+stop.x+' '+(stop.y+4));
        beam.setAttribute('opacity',Math.sin(progress*Math.PI));
      }
      const pulse=ramp((t-2150)/900);
      stop.node.toggleAttribute('data-pending',t<2150);
      stop.ping.setAttribute('r',6+22*pulse);
      stop.ping.setAttribute('opacity',Math.sin(pulse*Math.PI)*.65);
      if(stop.link)stop.link.setAttribute('stroke-dashoffset',1-ramp((t-2150)/780));
    }
    // Lift and bank during acceleration. Keep the chassis steady during docking.
    const phase=time%leg;
    const flight=Math.sin(Math.PI*ramp(phase/1880));
    const bank=7*Math.sin(2*Math.PI*ramp(phase/1880));
    const y=55-7*flight;
    rover.setAttribute('transform','translate('+x+' '+y+')');
    hull.setAttribute('transform','rotate('+bank+')');
    const thrust=.5+flight*(.68+.09*Math.sin(time/44));
    jets.setAttribute('transform','translate(0 10) scale(1 '+thrust+') translate(0 -10)');

    // Solve the two links of the arm so the gripper reaches the same point on
    // every relay without stretching the forearm during the approach.
    const dock=ease(ramp((phase-1470)/510))*ease(ramp((2970-phase)/510));
    const wristX=32-2*dock;
    const wristY=-1+(target.y+19-y+1)*dock;
    const dx=wristX-12, dy=wristY-2;
    const distance=Math.hypot(dx,dy);
    const bend=Math.sqrt(Math.max(0,16*16-distance*distance/4))/distance;
    const jointX=12+dx/2-dy*bend, jointY=2+dy/2+dx*bend;
    arm.setAttribute('d','M12 2L'+jointX+' '+jointY+' '+wristX+' '+wristY);
    elbow.setAttribute('cx',jointX);
    elbow.setAttribute('cy',jointY);
    claw.setAttribute('transform','translate('+wristX+' '+wristY+') rotate('+(42*(1-dock))+')');
  }
  function tick(now){
    if(previous)time=Math.min(duration,time+Math.min(80,now-previous));
    if(time===duration){ paused=true; sync(); return; }
    previous=now;
    draw();
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);
    previous=0;
    const label=waiting?'Start rover':time===duration?(motion.matches?'Play rover once':'Replay satellite connections'):paused?'Resume rover':'Pause rover';
    button.title=label;
    button.setAttribute('aria-label',label);
    draw();
    if(visible && !paused && !document.hidden)frame=requestAnimationFrame(tick);
  }
  // The first trigger consumes autoplay. Visibility changes only resume an unfinished pass.
  function start(){
    waiting=false;
    clearTimeout(timer);
    if(time===duration)time=0;
    paused=false;
    sync();
  }
  const timer=setTimeout(()=>{if(waiting)start()},Math.max(0,5000-performance.now()));
  button.addEventListener('pointerenter',event=>{
    if(waiting && event.pointerType==='mouse'){
      hoveredAt=performance.now();
      start();
    }
  });
  button.onclick=()=>{
    // A mouse click immediately following hover should leave the rover moving.
    if(performance.now()-hoveredAt<350)return;
    if(paused)start();
    else { paused=true; sync(); }
  };
  motion.addEventListener('change',()=>{
    if(motion.matches){
      clearTimeout(timer);
      waiting=false;
      paused=true;
      time=duration;
    }
    sync();
  });
  document.addEventListener('visibilitychange',sync);
  new IntersectionObserver(([entry])=>{
    visible=entry.intersectionRatio>=.45;
    sync();
  },{threshold:[0,.45]}).observe(button);
  sync();
});

// Show the recorded views in sync. No new inference runs in the browser.
const viewer = $('[data-viewer]');
if(viewer){
  const video = viewer.querySelector('video');
  const seek = viewer.querySelector('input');
  const play = viewer.querySelector('.play');
  const objects = viewer.querySelectorAll('[data-clip]');
  const copy = {
    taco_strainer:'Eight views from a head-mounted camera. The strainer’s shape error was 0.79% of its diameter, one of the best results across 56 TACO clips.',
    taco_eraser:'The hand hides most of the eraser. Its shape error was 3.44% of its diameter, close to the TACO median of 3.33%.',
    hocap_bottle:'I used this reconstructed bottle as a template to track its pose in HO-Cap video. Watch the label as the bottle turns.'
  };
  video.controls = false;
  viewer.querySelector('.playback').hidden = false;
  let touched = false;
  const start = () => video.play().catch(()=>{play.textContent='Play'});
  const pause = () => { touched=true; video.pause() };
  const toggle = () => { touched=true; video.paused ? start() : video.pause() };
  play.onclick = toggle;
  video.onclick = toggle;
  video.onplay = () => play.textContent='Pause';
  video.onpause = () => play.textContent='Play';
  function showTime(){
    const t = video.currentTime;
    seek.value = video.duration ? 1000*t/video.duration : 0;
    viewer.querySelector('.time').textContent=t.toFixed(1)+' s';
  }
  video.ontimeupdate = showTime;
  seek.oninput = () => {
    pause();
    if(video.duration) { video.currentTime=Number(seek.value)/1000*(video.duration-.025); showTime(); }
  };
  for(const btn of objects) btn.onclick=()=>{
    if(btn.getAttribute('aria-pressed')==='true') return;
    touched = true;
    for(const other of objects) other.setAttribute('aria-pressed',String(other===btn));
    const name=btn.dataset.clip;
    const base='/assets/media/reconstruction/'+name;
    video.poster=base+'.jpg';
    video.src=base+'.mp4';
    viewer.querySelector('.observation').textContent=copy[name];
    showTime();
    start();
  };
  let dragging;
  video.onpointerdown = e=>{
    if(!e.isPrimary) return;
    dragging=e.clientX;video.setPointerCapture(e.pointerId);
  };
  video.onpointermove = e=>{
    if(dragging==null||Math.abs(e.clientX-dragging)<5||!video.duration)return;
    pause();
    const rect=video.getBoundingClientRect();
    video.currentTime=Math.min(1,Math.max(0,(e.clientX-rect.left)/rect.width))*(video.duration-.025);
    video.onclick=null;
  };
  video.onlostpointercapture=()=>{dragging=null;setTimeout(()=>{video.onclick=toggle},100)};
  new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting) video.pause();
    else if(!touched&&!matchMedia('(prefers-reduced-motion: reduce)').matches) start();
  },{threshold:.35}).observe(video);
}
