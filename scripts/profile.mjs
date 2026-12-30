import {earth} from './art.mjs';

const gh = 'https://github.com/stevenybuilder';
const site = 'https://stevenybuilder.github.io';
const adk = 'Previously, I led three teams to build AI agents in <a href="https://venturebeat.com/business/experian-becomes-first-personal-finance-app-integrated-with-google-gemini">Google Gemini</a> using the <a href="https://adk.dev/">Google Agent Development Kit</a> (ADK).';
const contact = `<a href="mailto:stevenybusiness@gmail.com">Email</a><a href="${gh}">GitHub</a><a href="https://www.linkedin.com/in/stevenyang99">LinkedIn</a><a href="https://x.com/stevenyangt">X</a>`;

export function header(nav, report) {
  const links = [['home','Home'],['work','Work'],['research','Research'],['writing','Writing'],['about','About']];
  return `<header class="mast">
    <a class="handle" href="/" aria-label="Steven Yang, home"><span>stevenybuilder</span></a>
    <nav aria-label="Main">${links.map(([slug,label])=>`<a href="${slug==='home'?'/':'/'+slug+'/'}" ${nav===slug?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
    <a class="github" href="${gh}" aria-label="GitHub profile">GitHub</a>
${report?'':`<button class="theme" type="button" aria-label="Change color theme" hidden>
    Light</button>`}
  </header>`;
}

export const footer = `<footer class="foot"><span>© 2026 Steven Yang</span><nav aria-label="Contact">${contact}</nav></footer>`;

const projects = [
  ['car','BADAS 3.0','Autonomous driving','driving-rl','driving-rl',
    'I fine-tuned the V-JEPA video encoder with GRPO and LoRA, raising open-loop PDMS by <strong>8.5 points</strong> on 3,397 held-out NAVSIM scenes. <a href="https://stevenybuilder.github.io/driving-rl/#gpu">Batched CUDA scoring</a> sped up training rounds <strong>12.4×</strong>.',
    'I modified BADAS to update its trajectory only when a different maneuver ranked first. On 210 WorldEngine development scenes with reactive traffic, closed-loop PDMS rose 70% versus replanning every 0.5 seconds.'],
  ['flow','PhysicsNeMo','Fluid simulation','latent-grid-cfd','fluid-dynamics-wm',
    'My <a href="https://github.com/stevenybuilder/fluid-dynamics-wm">3D latent grid</a> reduced temperature error by <strong>46%</strong> versus a UNet and <strong>67%</strong> versus a tuned Transolver across 192 held-out server rooms.',
    'At the same training budget, mean absolute error fell from 0.421 °C to 0.229 °C. The grid beat the UNet in 191 of 192 rooms.'],
  ['cube','VGGT-1B','3D reconstruction','rgb-to-3d-asset','rgb-to-3d-asset',
    'Adapting VGGT’s camera pose head for object tracking raised rotation accuracy within 30° <strong>from 68.9% to 82.7%</strong> on <a href="https://stevenybuilder.github.io/rgb-to-3d-asset/#rotation">held-out HO-Cap video</a>.',
    `I fine-tuned the tracker on 857 simulated clips. On HOT3D, tracking accuracy rose from 62.8% to 71.0%. In the reconstruction model, distilling the image encoder reduced its size by 71%, from 609 MB to 175 MB. <a href="${gh}/vggt-object-tracking/tree/main/train">Tracking code</a>`]
];

function selected(extended=false) {
  return projects.map(([id,name,field,report,repo,summary,detail])=>`
    <article class="project-row ${id}" id="${id}">
      <div><div class="project-title"><h3><a href="${site}/${report}/">${name}<span aria-hidden="true"> ↗</span></a></h3><span>${field}</span>
        <a class="source" aria-label="${name} source code on GitHub" href="${gh}/${repo}">Code</a></div>
        <p>${summary}</p>${extended?`<p>${detail}</p>`:''}
      </div>
    </article>`).join('');
}

const papers = `
  <article class="entry" id="r-corl-2026">
    <h3 class="paper"><b>CoRL 2026</b> · <a href="https://github.com/corl2026-memory/corl2026-memory.github.io/blob/main/papers/051.pdf">MemJEPA</a><span>Memory for Robot Foundation Models</span></h3>
    <p>I trained a recurrent world model to predict the robot’s state under occlusion. Planning success rose from <strong>13% to 78%</strong> across reaching, pushing and navigation.</p>
  </article>
  <article class="entry" id="r-neurips-2026">
    <h3 class="paper"><b>NeurIPS 2026</b> · <a href="${gh}/jepa_steering">Second-Read Divergence</a><span>Long-Context Foundation Models</span></h3>
    <p>JEPA-WM selected different actions despite identical next-state predictions. I traced the divergence to a second read of the action history and recovered all <strong>200 reference plans</strong> by editing both reads.</p>
  </article>`;

const more = `<article class="entry" id="r-changing-a-robot-s-mind"><h3><a href="/pick-it-up/">Instruction following in π0.5</a></h3>
  <p>Replacing image-token states in late transformer layers restored task completion in <strong>18 of 20</strong> LIBERO trials with conflicting instructions, compared with 0 of 20 for early layers.</p></article>
  <article class="entry"><h3><a href="${gh}/memory-maze-rl">Memory Maze RL</a></h3>
  <p>I trained a navigation policy that pairs visual features with observations 16 steps later. I compared it against an LSTM with the same visual encoder architecture using asynchronous PPO across 96 environments.</p></article>
  <article class="entry"><h3><a href="${gh}/jepa_physics">Steering motion in V-JEPA 2</a></h3>
  <p>I isolated which video tokens control motion forecasts. The best late-layer intervention reduced directional error from <strong>92.1° to 11.3°</strong>.</p></article>`;

const awards = `<ul class="awards">
  <li><b>Google DeepMind Hackathon</b> · Best Use of DigitalOcean for <a href="${gh}/ai-meeting-autopilot">AI Meeting Autopilot</a></li>
  <li><b>AI Valley Robotics &amp; Hardware Hackathon</b> · Best Use of Convex for an ESP32 project</li>
  <li><b>Intuit AI/ML Hackathon</b> · Second place at NY Tech Week</li>
</ul>`;

const film = `<figure class="paddle">
  <video width="720" height="240" controls muted playsinline loop preload="none" poster="/assets/media/paddle.jpg" src="/assets/media/paddle.mp4" aria-label="A hand turns a paddle, alongside the hand and object masks and reconstructed mesh"></video>
  <figcaption>RGB video · Hand and object masks · Textured mesh <a href="${site}/rgb-to-3d-asset/#gallery">See the gallery ↗</a></figcaption>
</figure>`;

const home = `<div class="intro">
  <div><h1>Steven Yang</h1>
  <p>I’m a computer science grad student at <a href="https://www.cs.columbia.edu/">Columbia University</a>. I train <a href="#r-corl-2026">world models</a> for robots, reconstruct <a href="#cube">3D objects</a> from video and use reinforcement learning to teach <a href="#car">driving policies</a> when to change course.</p>
  <p class="previous">${adk}</p><nav class="reach" aria-label="Get in touch">${contact}</nav></div>
  ${earth}
</div>
<section><h2>Selected projects</h2>${selected()}${film}</section>
<section><h2>Research papers</h2>${papers}</section>
<section><h2>More research</h2>${more}</section>
<section><h2>Experience</h2>
<article class="entry"><h3>ML Engineering Lead <span class="org">· <a href="https://faculty.sites.uci.edu/starklab/">Stark Lab</a>, UC Irvine</span></h3>
<p>I led five researchers using Python and CUDA to analyze terabytes of fMRI data. We modeled how activity in the hippocampus changes during spatial navigation.</p></article>
<article class="entry"><h3>Section Leader <span class="org">· Stanford University</span></h3>
<p>I taught sections of <a href="https://stanforddaily.com/2026/09/28/creators-of-code-in-place-champion-human-connection-in-two-new-courses/">Probability for AI</a>, covering probability, statistics and the math behind transformers.</p></article>
<a class="more-work" href="/work/">More about my work →</a></section>
<section><h2>Hackathons</h2>
${awards}</section>`;

const research = `<h1>Research</h1>
<p>I study how memory and visual representations affect planning in robot policies and predictive world models.</p>
<section><h2>Papers</h2>${papers}</section>
<section><h2>Selected projects</h2>${selected(true)}</section>
<section><h2>More research</h2>${more}</section>`;

const posts = [
  ['/pick-it-up/','Instruction following in π0.5','Isolating the image representations that control a vision-language-action policy in simulation.','π0.5 interpretability robotics VLA LIBERO'],
  [site+'/driving-rl/','Training a driving policy with BADAS 3.0','Where the time goes in a GRPO round, and how I checked that the GPU scored every trajectory correctly.','autonomous driving reinforcement learning NAVSIM CUDA'],
  [site+'/latent-grid-cfd/','A latent grid for fluid dynamics','What a single training recipe learns about server rooms, aircraft and turbulent wakes.','PhysicsNeMo CFD simulation physics'],
  [site+'/rgb-to-3d-asset/','From RGB video to a 3D asset','Tracking object rotation under hand occlusion and reconstructing a textured mesh from RGB video.','VGGT tracking computer vision 3D reconstruction']
];
const writing = `<h1>Writing</h1>
<label for="post-search">Search my research notes</label>
<input type="search" id="post-search" placeholder="Try robotics, CUDA or 3D">
${posts.map(([url,title,summary,keywords])=>`<article class="entry" data-search="${[title,summary,keywords].join(' ').toLowerCase()}"><h2><a href="${url}">${title}</a></h2><p>${summary}</p></article>`).join('')}
<p class="empty-state">No notes match that search.</p>`;

const about = `<h1>About me</h1>
<img class="portrait" src="/assets/media/about-steven-yang-headshot.webp" width="600" height="899" alt="Steven Yang">
<p>I’m Steven, a computer science graduate student at Columbia University in New York.</p>
<p>As ML engineering lead at UC Irvine’s Stark Lab, I used brain scans to study how the hippocampus helps us tell similar places apart. Now I’m asking a related question about robots. When a familiar scene changes, what should a robot remember and what should it let go of?</p>
<p>I’m working on ways for robots to learn from new experiences without forgetting old skills. I also study how much data and compute a world model needs to plan well.</p>
<p>Outside the lab, I compete in martial arts. If you’re in New York and want to talk robots or training, <a href="mailto:stevenybusiness@gmail.com">say hi</a>.</p>
<p><a href="/work/">Work and teaching →</a></p>
<section><h2>Hackathons</h2>${awards}</section>
<section><h2>About this site</h2><p>The globe on my homepage uses <a href="https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/">the Black Marble</a> map of nighttime lights from 2016. Drag it to find your city, or use the arrow keys.</p></section>`;

const roles = [
  ['Section Leader · Stanford University','I taught a weekly section of <a href="https://stanforddaily.com/2026/09/28/creators-of-code-in-place-champion-human-connection-in-two-new-courses/">Probability for AI</a>, covering probability, statistics and the math behind transformers.'],
  ['Technical Product Manager · AI and ML Products',`I led three teams to build AI agents in Google Gemini using the <a href="https://adk.dev/">Google Agent Development Kit</a>. I also built evaluation datasets and regression tests for a dispute assistant serving more than seven million consumers.`],
  ['Product Advisory Board · <a href="https://www.databricks.com/">Databricks</a>','I led discussions with industry partners in New York.'],
  ['World Mechanics',`I reproduced a <a href="https://arxiv.org/abs/2602.07050">study of physics in video models</a> and extended it to test which internal changes steer V-JEPA 2’s forecasts. <a href="${gh}/jepa_physics">Code</a>`],
  ['Claude for Life Sciences Hackathon',`With medical and PhD students, I used 1,787 brain MRIs to study Alzheimer’s disease. <a href="${gh}/NeuroAD">NeuroAD</a> reached an AUC of 0.86 using MRI alone, with entire sites held out across 61 sites.`],
  ['ML Engineering Lead · Stark Lab, UC Irvine',`I used Python and CUDA to extract neural representations from terabytes of fMRI data, then modeled hippocampal activity during spatial navigation. I trained a team of five students in the <a href="https://faculty.sites.uci.edu/starklab/">lab</a>.`],
  ['U.S. Department of Commerce','I worked with four economists at the USPTO on a <a href="https://www.uspto.gov/sites/default/files/documents/USPTOSuccessAct.pdf">report to Congress</a> on innovation policy.']
];
const work = `<h1>Work and teaching</h1>${roles.map(([name,copy])=>`<article class="entry"><h2>${name}</h2><p>${copy}</p></article>`).join('')}
<section><h2>Education</h2><p>Columbia University · M.S. Computer Science</p>
<p>UC San Diego and UCLA · Computer science and mathematics</p><p>UC Irvine · Phi Beta Kappa, elected as a junior</p></section>`;

export const pages = [
  ['home','Steven Yang','I train world models for robots, build 3D vision systems and study reinforcement learning for autonomous driving.',home],
  ['research','Research','Papers and experiments on physical AI, robot memory and model training.',research],
  ['writing','Writing','Research notes on robotics, computer vision, reinforcement learning and fluid simulation.',writing],
  ['about','About me','Steven Yang, computer science graduate student at Columbia University in New York.',about],
  ['work','Work and teaching','Research, teaching and engineering experience.',work]
];
