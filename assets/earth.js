// Orthographic projection of NASA's Black Marble. Precompute the visible hemisphere
// so dragging only shifts texture coordinates, with no animation running at rest.
(() => {
  const hero = document.querySelector('.planet canvas');
  const horizon = document.querySelector('.horizon');
  const sky = document.querySelector('.backdrop');
  const canvas = hero || horizon;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const ctx = canvas.getContext('2d');
  const map = new Image();
  const hide = () => { if (hero) hero.parentElement.hidden=true; horizon.hidden=true; };
  if (!ctx) return hide();
  map.onerror = hide;
  map.onload = () => {
    const src = document.createElement('canvas');
    const w = src.width = map.width, h = src.height = map.height;
    const buffer = src.getContext('2d');
    buffer.drawImage(map,0,0);
    const texture = buffer.getImageData(0,0,w,h).data;
    const size = canvas.width, r = size/2, frame = ctx.createImageData(size,size);
    const offsets = new Int32Array(size*size).fill(-1);
    const air = new Float32Array(size*size);
    const tilt = Math.PI*32/180;
    for(let j=0;j<size;j++) for(let i=0;i<size;i++){
      const x = (i+.5-r)/r, y = (r-j-.5)/r, k=j*size+i;
      const z = Math.sqrt(1-x*x-y*y);
      if(!Number.isFinite(z)) continue;
      const lat = Math.asin(y*Math.cos(tilt)+z*Math.sin(tilt));
      const lon = Math.atan2(x,z*Math.cos(tilt)-y*Math.sin(tilt));
      offsets[k] = Math.floor(h*(.5-lat/Math.PI))*w + Math.floor(w*(.5+lon/(2*Math.PI)));
      air[k] = (.3+.7*Math.max(0, .7*y-.65*x))*(Math.pow(1-z,3)*.65+Math.pow(1-z,12)*1.5);
    }
    let longitude = -78, queued = false;
    function render(){
      queued = false;
      const y=window.scrollY;
      const distance=Math.max(1,document.documentElement.scrollHeight-innerHeight);
      const progress=Math.min(1,Math.max(0,y/distance));
      const rotation = reduce.matches ? 0 : progress*306;
      const shift = Math.round(w*(longitude+rotation)/360);
      const fade = hero ? Math.max(0,Math.min(1,(y-125)/245)) : 1;
      sky.style.setProperty('--fade',fade);
      sky.style.setProperty('--transit',reduce.matches?0:Math.sin(Math.PI*Math.max(0,1-Math.abs(progress-.7)*4)/2));
      if (hero) hero.parentElement.style.opacity=1-fade;
      sky.style.setProperty('--drift',(reduce.matches ? 0 : -progress*110)+'px');
      for(let k=0;k<offsets.length;k++){
        const pos = offsets[k];
        if(pos<0) continue;
        let q = pos+shift, col = pos%w+shift;
        if(col<0) q+=w;
        if(col>=w) q-=Math.floor(col/w)*w;
        const a=air[k], p=k*4, t=q*4;
        frame.data[p] = texture[t]*1.25+a*95;
        frame.data[p+1] = texture[t+1]*1.26+a*166;
        frame.data[p+2] = texture[t+2]*1.38+a*252+5;
        frame.data[p+3] = 255;
      }
      ctx.putImageData(frame,0,0);
      if(hero) {
        if(fade>0) {
          const bg=horizon.getContext('2d');
          bg.clearRect(0,0,size,size);
          bg.drawImage(hero,0,0);
        }
        hero.setAttribute('aria-valuenow',Math.round(longitude));
      }
    }
    function schedule(){
      if(!queued) requestAnimationFrame(render);
      queued=true;
    }
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    reduce.addEventListener('change',schedule);
    render();
    canvas.classList.add('ready');
    if(!hero) return;
    function turn(value){
      longitude = value>180 || value< -180 ? ((value+180)%360+360)%360-180 : value;
      if(!queued) requestAnimationFrame(render);
      queued=true;
    }
    let drag;
    canvas.onpointerdown = e => {
      if(!e.isPrimary || e.button!==0) return;
      drag = [e.clientX,longitude];
      canvas.setPointerCapture(e.pointerId);
    };
    canvas.onpointermove = e => {
      if(drag && canvas.hasPointerCapture(e.pointerId))
        turn(drag[1]-(e.clientX-drag[0])*155/canvas.clientWidth);
    };
    canvas.onlostpointercapture = () => { drag=null; };
    canvas.onkeydown = e => {
      const angles = {ArrowLeft:longitude-10,ArrowRight:longitude+10,
        ArrowDown:longitude-10,ArrowUp:longitude+10,Home:-180,End:180};
      if(Object.hasOwn(angles,e.key)) { e.preventDefault(); turn(angles[e.key]); }
    };
  };
  map.src='/assets/media/earth.jpg';
})();
