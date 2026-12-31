// Reproducible star positions keep the sky stable between page loads.
let state=151;
function random(){
  state = Math.imul(state,1664525)+1013904223 >>> 0;
  return state/4294967296;
}
// A mix of dim field stars, small clusters and a few bright diffraction spikes.
const stars = Array.from({length:530},(_,i)=>{
  const x=Math.floor(random()*980);
  const y=i<360 ? Math.floor(random()*820) : Math.round((x*.57+130+135*(random()+random()-1))%820);
  const mag=random()**5, r=(.58+mag*1.13).toFixed(2);
  const color=['#bbd7fb','#eef8ff','#9cbce6','#ffdfb7'][i%4];
  return `<g transform="translate(${x} ${y})" opacity="${(.38+.61*random()).toFixed(2)}" fill="${color}">${mag>.88?'<circle r="8" fill="url(#halo)"/><path d="M0-5 .7-.7 4 0 .7.7 0 5-.7.7-4 0-.7-.7Z"/>':''}<circle r="${r}"/></g>`;
}).join('');
export const sky = `<svg xmlns="http://www.w3.org/2000/svg" width="980" height="820"><defs><radialGradient id="halo"><stop stop-color="#cde6ff" stop-opacity=".62"/><stop offset="1" stop-color="#a5cbfa" stop-opacity="0"/></radialGradient></defs>${stars}</svg>`;

export const constellations = `<div class="charts" aria-hidden="true">
<svg viewBox="0 0 165 210" class="hunter">
  <path d="M31 39 86 18 126 53 90 100 113 174 37 191 65 111Z M65 111 77 105 90 100 M126 53 149 41 152 25"/>
  <g><circle cx="31" cy="39" r="3"/><circle cx="86" cy="18" r="1.6"/><circle cx="126" cy="53" r="2.5"/><circle cx="90" cy="100" r="2"/><circle cx="77" cy="105" r="2"/><circle cx="65" cy="111" r="2"/><circle cx="113" cy="174" r="3"/><circle cx="37" cy="191" r="2.1"/><circle cx="149" cy="41" r="1.5"/><circle cx="152" cy="25" r="1.4"/></g>
</svg>
<svg viewBox="0 0 208 150" class="dipper">
  <path d="M12 118 43 87 82 81 113 63 106 23 191 34 169 78 113 63"/>
  <g><circle cx="12" cy="118" r="2.2"/><circle cx="43" cy="87" r="2.8"/><circle cx="48" cy="83" r="1"/><circle cx="82" cy="81" r="2"/><circle cx="113" cy="63" r="2.5"/><circle cx="106" cy="23" r="2.5"/><circle cx="191" cy="34" r="3"/><circle cx="169" cy="78" r="2.1"/></g>
</svg></div>`;

export const earth = `<figure class="planet">
  <canvas width="760" height="760" role="slider" tabindex="0" aria-label="Rotate Earth, central longitude" aria-valuemin="-180" aria-valuemax="180" aria-valuenow="-78" aria-describedby="earth-help"></canvas>
  <span class="skip" id="earth-help">Drag the globe or use the left and right arrow keys.</span>
  <a class="orbiter" href="/assets/media/orbit.jpg" aria-label="View a robotic arm above Earth" title="A view from orbit">
    <svg viewBox="0 0 54 36" aria-hidden="true"><g stroke="#9fcafa" stroke-width=".9" fill="#214465"><path d="M1 12h18v12H1zM35 12h18v12H35z"/><path d="M1 18h52M7 12v12m6 0V12m28 0v12m6 0V12M26 9V5M22 6h9"/><path fill="#bdd5e8" d="M21 11h12v14H21z"/><path fill="#819fb6" d="M23 26h8l-2 4h-4z"/></g></svg>
  </a>
  <figcaption>Drag to rotate</figcaption>
</figure>`;

// Rover wheels sit on the heading rule. The boom pivots at the chassis joint.
export const rover = `<button class="rover" aria-label="Deploy the rover’s sampling arm" aria-pressed="false" title="Deploy the sampling arm" type="button">
<svg viewBox="0 0 122 48" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" aria-hidden="true">
  <path opacity=".48" d="M1 46h5m4 0h4m4 0h4m4 0h5m3 0h4m4 0h4"/>
  <g class="chassis">
    <path d="M53 42l9-10 12 10 8-10 11 10M80 26V10m3 16V10M55 26l-9-12m9 12V9"/>
    <path fill="var(--bg)" d="M72 5h19v7H72zM44 22h51l-6 11H55z"/>
    <path fill="currentColor" d="M48 22h26v5H51zM78 24h13v4H78z"/>
    <circle cx="86" cy="8.5" r="1.9" stroke="var(--sun)"/>
    <path d="M55 12l9-3q-2 10-9 3" fill="currentColor"/>
    <g class="boom">
      <path d="M89 30l9-13 14 2" stroke-width="3"/><circle cx="98" cy="17" r="2.3" fill="var(--bg)"/>
      <path d="M119 15h-6l-2 4 2 4h6"/>
    </g>
    <circle cx="89" cy="30" r="2.5" fill="var(--bg)"/>
    <path d="M48 41h51" stroke-width="2"/>
    <g fill="var(--bg)" stroke-width="2"><circle cx="53" cy="41" r="6"/><circle cx="74" cy="41" r="6"/><circle cx="93" cy="41" r="6"/></g>
    <path d="M51 41h4m17 0h4m15 0h4" stroke-width="3"/>
  </g>
</svg></button>`;
