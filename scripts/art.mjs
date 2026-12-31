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

// The rover stops below each relay. Coordinates are shared by the drawing and animation.
const relays = [[117,28,-23],[267,17,16],[420,24,-16]];
export const rover = `<button class="rover" aria-label="Replay satellite connections" title="Replay satellite connections" type="button">
<svg viewBox="0 0 480 86" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" aria-hidden="true">
  <defs>
    <linearGradient id="ion" x2="0" y2="1">
      <stop stop-color="#f4ffff"/><stop offset=".38" stop-color="#76e0ff"/>
      <stop offset="1" stop-color="#379bff" stop-opacity="0"/>
    </linearGradient>
    <g id="relay-unit">
      <path d="M-17-4h11v8h-11z M6-4h11v8H6z" fill="currentColor" fill-opacity=".19"/>
      <path d="M-17 0h34M-11-4v8M11-4v8" stroke-width=".75"/>
      <rect x="-4" y="-5" width="8" height="10" rx="1" fill="var(--bg)"/>
      <path d="M-3 7q3 4 6 0M0 8v3"/>
    </g>
  </defs>
  <path d="M117 28Q190 7 267 17T420 24" opacity=".3" stroke-width=".9" stroke-dasharray="2 6"/>
  ${relays.map(([x,y,angle],i)=>`<g class="relay" data-x="${x}" data-y="${y}">
${i===0?'':`<path class="link" d="${i===1?'M117 28Q190 7 267 17':'M267 17Q344 27 420 24'}" pathLength="1" stroke-dasharray="1" stroke-width="1" opacity=".68"/>`}
    <g transform="translate(${x} ${y}) rotate(${angle})">
      <use href="#relay-unit"/>
      <circle class="ping" r="12" opacity="0" stroke-width="1"/>
      <circle class="lamp" r="1.9" stroke="none" fill="var(--sun)"/>
    </g>
  </g>`).join('')}
  <path class="beam" stroke="var(--sun)" stroke-dasharray="2 3" opacity="0"/>
  <g class="vehicle" transform="translate(28 55)">
    <g class="hull" stroke="#172e48" stroke-width="1.15">
      <g class="exhaust" stroke="none" fill="url(#ion)">
        <path d="M-18 10Q-16 20-14 25Q-11 20-10 10Z M10 10Q12 20 14 25Q17 20 18 10Z"/>
        <path fill="#dffbff" d="M-16 10l2 8 2-8M12 10l2 8 2-8"/>
      </g>
      <path fill="#456887" d="M-10-7h20v20l-5 4H-4l-6-4z"/>
      <path fill="#a8c1d6" d="M-10 1H9l-1 11-5 3h-7l-5-3z"/>
      <path fill="#edf6fe" d="M-7 1H7L6 11H-6z"/>
      <path stroke="#315372" d="M-3 6h6m-6 2h4"/>
      <path stroke="#aaceeb" d="M-10-12l-5-10"/>
      <circle cx="-15" cy="-22" r="1.9" fill="#ffd28d" stroke="none"/>
      <g fill="#aac5d9">
        <path d="M-18 11l1-6h6l1 6zM10 11l1-6h6l1 6z"/>
        <rect x="-18" y="-5" width="8" height="12" rx="3"/>
        <rect x="10" y="-5" width="8" height="12" rx="3"/>
      </g>
      <path d="M-17-1h6M11-1h6" stroke="#ffb563" stroke-width="3"/>
      <path d="M-13-5Q-14-18-4-19H5Q15-18 14-6L11 0Q0 4-11 0Z" fill="#deecf7"/>
      <path d="M-11-10Q-9-14-5-14H9Q14-13 14-8V-6Q13-1 8-1H-4Q-10-1-11-6Z" fill="#0b2239"/>
      <path d="M-7-16H3" stroke="#fff" stroke-width="1.5"/>
      <circle cx="5" cy="-8" r="5" fill="#174363" stroke="#8cdcfe"/>
      <circle cx="6" cy="-8" r="2.7" fill="#77e7f4"/>
      <circle cx="7" cy="-9" r="1.2" fill="white" stroke="none"/>
      <path d="M-7-8h2m1 0h2" stroke="#ffce79" stroke-width="2"/>
    </g>
    <g class="arm" stroke-linecap="round">
      <path class="reach-arm" d="M12 2L24 8 36-2" stroke="#87a7c6" stroke-width="3.4"/>
      <circle cx="12" cy="2" r="3.6" fill="#284863" stroke="#d2e6f5"/>
      <circle class="elbow" cx="24" cy="8" r="2.7" fill="#ffc58a" stroke="#254361"/>
      <g class="pincer" transform="translate(36 -2)">
        <path d="M0 0l-4-4 1-4M0 0l4-4-1-4" stroke-width="2" stroke="currentColor"/>
        <circle r="1.6" fill="#c1e1fc" stroke="none"/>
      </g>
    </g>
  </g>
</svg></button>`;
