// Reproducible star positions keep the sky stable between page loads.
let state=151;
function random(){
  state = Math.imul(state,1664525)+1013904223 >>> 0;
  return state/4294967296;
}
const stars = Array.from({length:370},()=>{
  const x=Math.floor(random()*980),y=Math.floor(random()*820);
  const r=random()**5;
  return `<circle cx="${x}" cy="${y}" r="${(.42+r*.88).toFixed(2)}" opacity="${(.23+.62*random()).toFixed(2)}"/>`;
}).join('');
export const sky = `<svg xmlns="http://www.w3.org/2000/svg" width="980" height="820" fill="#b7d8ff">${stars}</svg>`;

export const earth = `<figure class="planet">
  <canvas width="760" height="760" role="slider" tabindex="0" aria-label="Rotate Earth, central longitude" aria-valuemin="-180" aria-valuemax="180" aria-valuenow="-78" aria-describedby="earth-help"></canvas>
  <span class="skip" id="earth-help">Drag the globe or use the left and right arrow keys.</span>
  <a class="orbiter" href="/assets/media/orbit.jpg" aria-label="View a robotic arm above Earth" title="A view from orbit">
    <svg viewBox="0 0 54 36" aria-hidden="true"><g stroke="#9fcafa" stroke-width=".9" fill="#214465"><path d="M1 12h18v12H1zM35 12h18v12H35z"/><path d="M1 18h52M7 12v12m6 0V12m28 0v12m6 0V12M26 9V5M22 6h9"/><path fill="#bdd5e8" d="M21 11h12v14H21z"/><path fill="#819fb6" d="M23 26h8l-2 4h-4z"/></g></svg>
  </a>
  <figcaption>Drag to rotate</figcaption>
</figure>`;
