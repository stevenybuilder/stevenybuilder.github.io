const paths = {
  bot: '<circle cx="16" cy="16" r="10"/><path d="M6 16c-9 10-2 11 11 4S34 5 25 8"/><circle cx="23" cy="8" r="2.5" fill="currentColor" stroke="none"/>',
  car: '<path d="M5 11h22M3 18l4-7 3-6h12l3 6 4 7v8h-4v-3H7v3H3Zm4-1h4m10 0h4m-11 3h4M2 11h3m22 0h3"/>',
  flow: '<path d="M2 10c8 0 8-5 15-5s7 5 13 5M2 14c8 0 9-5 15-5s6 5 13 5M2 18c8 0 9 5 15 5s6-5 13-5M2 22c8 0 8 5 15 5s7-5 13-5"/><circle cx="17" cy="16" r="3"/>',
  cube: '<path d="m16 2 12 7v14l-12 7-12-7V9ZM4 9l12 7 12-7M16 16v14"/><path opacity=".65" stroke-dasharray="2 3" d="M16 2v14l12 7M16 16 4 23"/>'
};
export function icon(name) {
  return `<svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${paths[name]}</svg>`;
}
// A sparse, fixed star field around the globe. The foreground arc crosses the disc.
const stars = Array.from({length:94},(_,i)=>{
  const x = ((i+3)*473)%389, y = ((i+7)**2*67+71*i)%317;
  const r = Math.hypot(x-194,y-158);
  if(r<128) return '';
  return `<circle cx="${x}" cy="${y}" r="${i%7 ? .62:1}" opacity="${.24+(i%6)*.1}"/>`;
}).join('');
export const earth = `<figure class="planet">
  <svg class="space" viewBox="0 0 390 316" fill="currentColor" aria-hidden="true">${stars}
    <path transform="rotate(-26 195 158)" d="M21 158 A174 47 0 0 1 369 158" fill="none" stroke="currentColor" opacity=".42" stroke-width=".85"/>
  </svg>
  <svg class="orbit" viewBox="0 0 390 316" fill="none" stroke="currentColor" aria-hidden="true">
    <g transform="rotate(-26 195 158)">
      <path d="M369 158 A174 47 0 0 1 21 158" opacity=".42" stroke-width=".85"/>
      <g transform="translate(329 188) rotate(-25)" stroke-width="1">
        <path d="M-14 0H14M0 -6V5" />
        <rect x="-4" y="-5" width="8" height="10" rx="1.3" fill="#d0e3f4"/>
        <path d="M-17-3h10v6h-10zM7-3h10v6H7z" fill="#336292"/>
        <path d="M12-3v6M-12-3v6"/>
      </g>
    </g>
  </svg>
  <canvas width="660" height="660" role="slider" tabindex="0" aria-label="Rotate Earth, central longitude" aria-valuemin="-180" aria-valuemax="180" aria-valuenow="-78" aria-describedby="earth-help"></canvas>
  <span class="skip" id="earth-help">Drag the globe or use the left and right arrow keys.</span>
  <figcaption><a href="https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/">NASA Earth Observatory</a> · <span>Drag to rotate</span></figcaption>
</figure>`;
