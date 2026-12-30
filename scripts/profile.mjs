import {earth, icon} from './art.mjs';

const gh = 'https://github.com/stevenybuilder';
const site = 'https://stevenybuilder.github.io';
const adk = 'Previously, I led three teams to build AI agents in Google Gemini using the Google Agent Development Kit (<a href="https://adk.dev/">ADK</a>).';
const contact = `<a href="mailto:stevenybusiness@gmail.com">Email</a><a href="${gh}">GitHub</a><a href="https://www.linkedin.com/in/stevenyang99">LinkedIn</a><a href="https://x.com/stevenytechs">X</a>`;

export function header(nav, report) {
  const links = [['home','Home'],['research','Research'],['writing','Writing'],['about','About']];
  return `<header class="mast">
    <a class="handle" href="/" aria-label="Steven Yang, home">${icon('bot')}<span>stevenybuilder</span></a>
    <nav aria-label="Main">${links.map(([slug,label])=>`<a href="${slug==='home'?'/':'/'+slug+'/'}" ${nav===slug?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
    <a class="github" href="${gh}" aria-label="GitHub profile"><img src="/assets/icons/github.svg" alt="" width="19" height="19"></a>
${report?'':`<button class="theme" type="button" aria-label="Change color theme" hidden>
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true">
    <g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></g>
    <path class="moon" d="M21 14A9.3 9.3 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z"/></svg></button>`}
  </header>`;
}

export const footer = `<footer class="foot"><span>© 2026 Steven Yang</span><nav aria-label="Contact">${contact}</nav></footer>`;

const projects = [
  ['car','BADAS 3.0','Autonomous driving','driving-rl','driving-rl',
    'I sped up GRPO training rounds <strong>12.4×</strong> by scoring driving trajectories in parallel on the GPU with CUDA. Each round took 39.5 seconds, down from 490.5.',
    'Every one of the 204,876 scores matched the CPU reference within 6 × 10⁻⁸. The driving policy improved from 81.37 to 89.87 PDMS across 3,397 held-out NAVSIM scenes.'],
  ['flow','PhysicsNeMo','Fluid simulation','latent-grid-cfd','fluid-dynamics-wm',
    'I trained a 3D latent grid to predict airflow and temperature. It cut temperature error by <strong>46%</strong> compared with a UNet across 192 held-out server rooms.',
    'At the same training budget, mean absolute error fell from 0.421 °C to 0.229 °C. The grid beat the UNet in 191 of 192 rooms.'],
  ['cube','VGGT-1B','3D reconstruction','rgb-to-3d-asset','rgb-to-3d-asset',
    'I adapted a camera pose model to track objects turning in a hand. On held-out HO-Cap video, the share of frames within 30° of the true rotation rose <strong>from 68.9% to 82.7%</strong>.',
    `I fine-tuned the tracker on 857 simulated clips. On HOT3D, tracking accuracy rose from 62.8% to 71.0%. In the reconstruction model, distilling the image encoder reduced its size by 71%, from 609 MB to 175 MB. <a href="${gh}/vggt-object-tracking/tree/main/train">Tracking code</a>`]
];

function selected(extended=false) {
  return projects.map(([id,name,field,report,repo,summary,detail])=>`
    <article class="project-row ${id}" id="${id}">
      ${icon(id)}
      <div><div class="project-title"><h3><a href="${site}/${report}/">${name}<span aria-hidden="true"> ↗</span></a></h3><span>${field}</span>
        <a class="source" aria-label="${name} source code on GitHub" href="${gh}/${repo}">Code</a></div>
        <p>${summary}</p>${extended?`<p>${detail}</p>`:''}
      </div>
    </article>`).join('');
}

const papers = `
  <article class="entry" id="r-corl-2026">
    <h3><small>CoRL 2026</small><a href="https://github.com/corl2026-memory/corl2026-memory.github.io/blob/main/papers/051.pdf">MemJEPA</a></h3>
    <div class="venue">Memory for Robot Foundation Models</div>
    <p>How does a robot keep track of its arm when it disappears from view? I trained a recurrent world model that raised success under occlusion from <strong>13% to 78%</strong> across reaching, pushing and navigation.</p>
  </article>
  <article class="entry" id="r-neurips-2026">
    <h3><small>NeurIPS 2026</small><a href="${gh}/jepa_steering">Second-Read Divergence</a></h3>
    <div class="venue">Long-Context Foundation Models</div>
    <p>A planner can predict the same next state and still choose a different action. I traced the difference to how it reads past actions a second time.</p>
  </article>`;

const more = `<article class="entry" id="r-changing-a-robot-s-mind"><h3><a href="/pick-it-up/">Changing a robot’s mind</a></h3>
  <p>I changed how π0.5 represented the scene to get a robot to pick up the right object. Edits in late layers worked in <strong>18 of 20</strong> simulated trials. The same edits in early layers never worked.</p></article>
  <article class="entry"><h3><a href="${gh}/memory-maze-rl">Memory Maze RL</a></h3>
  <p>What should an agent remember on its way through a maze? I compared a policy that delays writing to memory with an LSTM on long navigation tasks.</p></article>
  <article class="entry"><h3><a href="${gh}/jepa_physics">Steering motion in V-JEPA 2</a></h3>
  <p>I changed a video model’s prediction of where an object would move. The best late-layer edit brought the forecast from 92.1° off target to 11.3°.</p></article>`;

const awards = `<ul class="awards">
  <li><b>Google DeepMind Hackathon</b> · Best Use of DigitalOcean for <a href="${gh}/ai-meeting-autopilot">AI Meeting Autopilot</a> (2026)</li>
  <li><b>AI Valley Robotics &amp; Hardware Hackathon</b> · Best Use of Convex for an ESP32 project (2025)</li>
  <li><b>Intuit AI/ML Hackathon</b> · Second place at NY Tech Week (2026)</li>
</ul>`;

const film = `<figure class="paddle">
  <video width="720" height="240" controls muted playsinline loop preload="none" poster="/assets/media/paddle.jpg" src="/assets/media/paddle.mp4" aria-label="A hand turns a paddle, alongside the hand and object masks and reconstructed mesh"></video>
  <figcaption>RGB video · Hand and object masks · Textured mesh <a href="${site}/rgb-to-3d-asset/#gallery">See the gallery ↗</a></figcaption>
</figure>`;

const home = `<div class="intro">
  <div><h1>Steven Yang</h1>
  <p>I’m a computer science grad student at Columbia University working on physical AI. I build world models for robots, reconstruct 3D objects from video and train autonomous driving policies with reinforcement learning.</p>
  <p class="previous">${adk}</p></div>
  ${earth}
</div>
<section><h2>Selected projects</h2>${selected()}${film}</section>
<section><h2>Research papers</h2>${papers}</section>
<section><h2>More research</h2>${more}</section>
<section><h2>Background</h2>
<p>I got interested in memory while studying how people navigate virtual worlds in UC Irvine’s Stark Lab. These days I also teach probability for AI at Stanford.</p>
${awards}<a href="/work/">More about my work →</a></section>`;

const research = `<h1>Research</h1>
<p>What does a model need to remember to make a good decision? I study that question in robots, driving policies and video models.</p>
<section><h2>Papers</h2>${papers}</section>
<section><h2>Selected projects</h2>${selected(true)}</section>
<section><h2>More research</h2>${more}</section>`;

const posts = [
  ['/pick-it-up/','Changing a robot’s mind','Watch the same simulated robot follow two different instructions after a change inside its vision model.','π0.5 interpretability robotics VLA LIBERO'],
  [site+'/driving-rl/','Training a driving policy with BADAS 3.0','Where the time goes in a GRPO round, and how I checked that the GPU scored every trajectory correctly.','autonomous driving reinforcement learning NAVSIM CUDA'],
  [site+'/latent-grid-cfd/','A latent grid for fluid dynamics','What a single training recipe learns about server rooms, aircraft and turbulent wakes.','PhysicsNeMo CFD simulation physics'],
  [site+'/rgb-to-3d-asset/','From RGB video to a 3D asset','How to recover an object’s shape when the hand turning it keeps getting in the way.','VGGT tracking computer vision 3D reconstruction']
];
const writing = `<h1>Writing</h1>
<label for="post-search">Search my research notes</label>
<input type="search" id="post-search" placeholder="Try robotics, CUDA or 3D">
${posts.map(([url,title,summary,keywords])=>`<article class="entry" data-search="${[title,summary,keywords].join(' ').toLowerCase()}"><h2><a href="${url}">${title}</a></h2><p>${summary}</p></article>`).join('')}
<p class="empty-state">No notes match that search.</p>`;

const about = `<h1>About me</h1>
<img class="portrait" src="/assets/media/about-steven-yang-headshot.webp" width="600" height="899" alt="Steven Yang">
<p>I’m Steven, a computer science graduate student at Columbia University in New York.</p>
<p>I started out studying human memory. At UC Irvine, I used brain scans to study how the hippocampus helps us tell similar places apart. Now I’m asking a related question about robots. When a familiar scene changes, what should a robot remember and what should it let go of?</p>
<p>I’m working on ways for robots to learn from new experiences without forgetting old skills. I also study how much data and compute a world model needs to plan well.</p>
<p>Outside the lab, I compete in martial arts. If you’re in New York and want to talk robots or training, <a href="mailto:stevenybusiness@gmail.com">say hi</a>.</p>
<p><a href="/work/">Work and teaching →</a></p>
<section><h2>Hackathons</h2>${awards}</section>
<section><h2>About this site</h2><p>The globe on my homepage uses <a href="https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/">NASA Earth Observatory’s Black Marble</a> map of nighttime lights from 2016. Drag it to find your city, or use the arrow keys.</p></section>`;

const roles = [
  ['Stanford University','Oct 2026 – present','I teach a weekly section of Probability for AI, covering probability, statistics and the math behind transformers.'],
  ['AI and machine learning products','Oct 2021 – Oct 2026',`I led three teams to build AI agents in Google Gemini using the <a href="https://adk.dev/">Google Agent Development Kit</a>. I also built evaluation datasets and regression tests for a dispute assistant serving more than seven million consumers.`],
  ['Databricks','Apr – Oct 2026','I served on the Product Advisory Board in New York.'],
  ['World Mechanics','Sep 2026',`I reproduced a <a href="https://arxiv.org/abs/2602.07050">study of physics in video models</a> and extended it to test which internal changes steer V-JEPA 2’s forecasts. <a href="${gh}/jepa_physics">Code</a>`],
  ['Claude for Life Sciences Hackathon','Jul 2026',`With medical and PhD students, I used 1,787 brain MRIs to study Alzheimer’s disease. <a href="${gh}/NeuroAD">NeuroAD</a> reached an AUC of 0.86 using MRI alone, with entire sites held out across 61 sites.`],
  ['Stark Lab, UC Irvine','Jun 2017 – Mar 2020',`I used Python and CUDA to extract neural representations from terabytes of fMRI data, then modeled hippocampal activity during spatial navigation. I trained a team of five students in the <a href="https://faculty.sites.uci.edu/starklab/">lab</a>.`],
  ['U.S. Department of Commerce','Jun – Aug 2019','I worked with four economists at the USPTO on a <a href="https://www.uspto.gov/sites/default/files/documents/USPTOSuccessAct.pdf">report to Congress</a> on innovation policy.']
];
const work = `<h1>Work and teaching</h1>${roles.map(([name,date,copy])=>`<article class="entry"><h2>${name}</h2><div class="venue">${date}</div><p>${copy}</p></article>`).join('')}
<section><h2>Education</h2><p>Columbia University · M.S. Computer Science · 2026 – Present</p>
<p>UC San Diego and UCLA · Computer science and mathematics</p><p>UC Irvine · Phi Beta Kappa, elected as a junior</p></section>`;

export const pages = [
  ['home','Steven Yang','I train world models for robots, build 3D vision systems and study reinforcement learning for autonomous driving.',home],
  ['research','Research','Papers and experiments on physical AI, robot memory and model training.',research],
  ['writing','Writing','Research notes on robotics, computer vision, reinforcement learning and fluid simulation.',writing],
  ['about','About me','Steven Yang, computer science graduate student at Columbia University in New York.',about],
  ['work','Work and teaching','Research, teaching and engineering experience.',work]
];
