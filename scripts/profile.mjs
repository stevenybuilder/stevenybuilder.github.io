import {earth, rover} from './art.mjs';

const gh = 'https://github.com/stevenybuilder';
const site = 'https://stevenybuilder.github.io';
const adk = 'Previously, I led three teams to build AI agents in Google Gemini using the Google Agent Development Kit (<a href="https://adk.dev/">ADK</a>).';
const contact = `<a href="mailto:stevenybusiness@gmail.com">Email</a><a href="${gh}">GitHub</a><a href="https://www.linkedin.com/in/stevenyang99">LinkedIn</a><a href="https://x.com/stevenyangt">X</a>`;

export function header(nav, report) {
  const links = [['home','Home'],['research','Research'],['work','Work']];
  return `<header class="mast">
    <nav aria-label="Main">${links.map(([slug,label])=>`<a href="${slug==='home'?'/':'/'+slug+'/'}" ${nav===slug?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
    <a class="github" href="${gh}" aria-label="GitHub profile">GitHub</a>
${report?'':`<button class="theme" type="button" aria-label="Change color theme" hidden>
    Light</button>`}
  </header>`;
}

export const footer = `<footer class="foot"><span>© 2026 Steven Yang</span><nav aria-label="Contact">${contact}</nav></footer>`;

const projects = [
  ['car','BADAS 3.0','Autonomous driving','driving-rl','driving-rl',
    'I fine-tuned the V-JEPA video encoder with GRPO and LoRA, raising open-loop PDMS by <strong>8.5</strong>&nbsp;points on 3,397 held-out NAVSIM scenes. <a href="https://stevenybuilder.github.io/driving-rl/#gpu">Batched CUDA scoring</a> sped up training rounds&nbsp;<strong>12.4×</strong>.',
    'I modified BADAS to update its trajectory only when a different maneuver ranked first. On 210 WorldEngine development scenes with reactive traffic, closed-loop PDMS rose 70% versus replanning every 0.5 seconds.'],
  ['flow','PhysicsNeMo','Computational fluid dynamics','latent-grid-cfd','fluid-dynamics-wm',
    'My <a href="https://github.com/stevenybuilder/fluid-dynamics-wm">3D latent grid</a> reduced temperature error by <strong>46%</strong> versus a UNet and <strong>67%</strong> versus a tuned Transolver across 192 held-out server rooms.',
    'At the same training budget, mean absolute error fell from 0.421 °C to 0.229 °C. The grid beat the UNet in 191 of 192 rooms.'],
  ['cube','VGGT-1B','3D reconstruction','rgb-to-3d-asset','rgb-to-3d-asset',
    'Adapting VGGT’s camera pose head for object tracking raised rotation accuracy within 30° from <strong>68.9%</strong> to <strong>82.7%</strong> on <a href="https://stevenybuilder.github.io/rgb-to-3d-asset/#rotation">held-out HO-Cap video</a>.',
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

const results = items => `<dl class="numbers">${items.map(([n,label])=>`<div><dt>${label}</dt><dd>${n}</dd></div>`).join('')}</dl>`;
const papers = [
  ['r-corl-2026','CoRL 2026','MemJEPA','Memory for Robot Foundation Models','https://github.com/corl2026-memory/corl2026-memory.github.io/blob/main/papers/051.pdf',
    'I trained a recurrent world model to keep track of a robot when it disappears from view. Under occlusion, the planner succeeded in 78% of trials, up from 13% without memory.',
    [['6×','average success rate'],['53%','less time to replan'],['300','plans per decision']],
    'I masked the robot in the input video and left it visible in the prediction targets. The planner used a single memory state to score 300 possible action sequences. That cut replanning time from 277 to 130 ms on an RTX 4090. I evaluated reaching, pushing and navigation.'],
  ['r-neurips-2026','NeurIPS 2026','Second-Read Divergence','Long-Context Foundation Models',gh+'/jepa_steering',
    'Why would a planner choose a different action if its prediction stayed the same? I traced the change to a second read of the action history. Editing both reads recovered all 200 reference plans.',
    [['5','world models'],['6','tasks'],['200/200','plans recovered']],
    'I held the predicted next state fixed and changed which earlier actions the planner could read. A second access to those actions let the intervention affect the plan. I repeated the comparison with both reads controlled.']
].map(([id,venue,title,topic,url,description,stats,method])=>`
  <article class="publication" id="${id}">
    <div class="conference">${venue}</div>
    <div><h3><a href="${url}">${title}</a></h3>
    <div class="topic">${topic}</div>
    <p>${description}</p>
    <div class="reading"><a href="${url}">${url.endsWith('pdf')?'Paper PDF':'Code and results'} ↗</a></div>
    ${results(stats)}
    <details><summary>How it works</summary><p>${method}</p></details></div>
  </article>`).join('');

const more = `<article class="entry" id="r-changing-a-robot-s-mind"><h3><a href="/pick-it-up/">Instruction following in π0.5</a></h3>
  <p>Replacing image-token states in late transformer layers restored task completion in 18 of 20 LIBERO trials with conflicting instructions, compared with 0 of 20 for early layers.</p></article>
  <article class="entry"><h3><a href="${gh}/memory-maze-rl">Memory Maze RL</a></h3>
  <p>I trained a world model to predict what an agent would see 16 steps ahead. Fast weights reduced prediction error by <strong>12–14%</strong> against full attention. I also tested the memory in a <a href="${gh}/memory-maze-rl#navigation-policy">PPO navigation policy</a> across 96 environments.</p></article>
  <article class="entry"><h3><a href="${gh}/jepa_physics">Steering motion in V-JEPA 2</a></h3>
  <p>I isolated which video tokens control motion forecasts. The best late-layer intervention reduced directional error from 92.1° to 11.3°.</p></article>`;

const awards = `<ul class="awards">
  <li><b>Google DeepMind Hackathon</b> · Best Use of DigitalOcean for <a href="${gh}/ai-meeting-autopilot">AI Meeting Autopilot</a></li>
  <li><b>AI Valley Robotics &amp; Hardware Hackathon</b> · Convex Challenge Winner — Built a vision-guided ESP32 robotic arm to dispense medication</li>
  <li><b>Intuit AI/ML Hackathon</b> · Used Markov chains to predict loan defaults and placed 2nd on the hidden test set.</li>
</ul>`;

const film = `<figure class="paddle" data-viewer>
  <figcaption><b>From video to a 3D mesh</b><a href="${site}/rgb-to-3d-asset/#gallery">Full study ↗</a></figcaption>
  <div class="objects" role="group" aria-label="Choose a reconstruction">
    <button type="button" data-clip="taco_strainer" aria-pressed="true">Strainer</button>
    <button type="button" data-clip="taco_eraser" aria-pressed="false">Eraser</button>
    <button type="button" data-clip="hocap_bottle" aria-pressed="false">Bottle</button>
  </div>
  <div class="viewer">
    <video width="720" height="240" controls muted playsinline loop preload="metadata" poster="/assets/media/reconstruction/taco_strainer.jpg" src="/assets/media/reconstruction/taco_strainer.mp4" aria-label="Source video, object masks and rendered 3D reconstruction"></video>
  </div>
  <div class="stages" aria-hidden="true"><span>RGB input</span><span>Segmentation</span><span>3D mesh</span></div>
  <div class="playback" hidden><button type="button" class="play">Play</button>
  <input aria-label="Scrub through the video and mesh turntable" min="0" max="1000" step="1" value="0" type="range">
  <span class="time">0.0 s</span></div>
  <p class="observation" aria-live="polite">Eight views from a head-mounted camera. The strainer’s shape error was 0.79% of its diameter, one of the best results across 56 TACO clips.</p>
</figure>`;

const home = `<div class="intro">
  <div><h1>Steven Yang</h1>
  <p>I’m a computer science graduate student at Columbia University focused on model training for physical AI. I build <a href="#r-corl-2026">world models</a> for robotics, develop <a href="#cube">computer vision</a> systems for 3D reconstruction and use <a href="#car">reinforcement learning</a> to train autonomous driving policies.</p>
  <p class="previous">${adk}</p><nav class="reach" aria-label="Get in touch">${contact}</nav></div>
  ${earth}
</div>
<section class="with-rover"><h2>Selected projects</h2>${rover}${selected()}${film}</section>
<section><h2>Research papers</h2>${papers}</section>

<section><h2>Experience</h2>
<article class="entry"><h3>ML Engineering Lead <span class="org">· <a href="https://faculty.sites.uci.edu/starklab/">Stark Lab</a>, UC Irvine</span></h3>
<p>I led five researchers using Python and CUDA to analyze terabytes of fMRI data. We modeled how activity in the hippocampus changes during spatial navigation.</p></article>
<article class="entry"><h3>Section Leader <span class="org">· <a href="https://www.stanford.edu/">Stanford University</a></span></h3>
<p>I taught sections of <a href="https://stanforddaily.com/2026/09/28/creators-of-code-in-place-champion-human-connection-in-two-new-courses/">Probability for AI</a>, covering probability, statistics and the math behind transformers.</p></article>
<a class="more-work" href="/work/">More about my work →</a></section>
<section><h2>Hackathons</h2>
${awards}</section>`;

const research = `<h1>Research</h1>
<p>I study how memory and visual representations affect planning in robot policies and predictive world models.</p>
<section><h2>Papers</h2>${papers}</section>
<section class="with-rover"><h2>Selected projects</h2>${rover}${selected(true)}</section>
<section id="more"><h2>More research</h2>${more}
<article class="entry"><h3><a href="${gh}/NeuroAD">NeuroAD</a></h3>
<p>I used 1,787 brain MRIs to distinguish Alzheimer’s disease from normal aging. Holding out entire imaging sites, the model achieved <strong>0.86 AUC</strong> across 61 sites.</p></article></section>`;

const roles = [
  ['ML Engineering Lead','<a href="https://faculty.sites.uci.edu/starklab/">Stark Lab</a> · UC Irvine','I led five researchers building Python and CUDA tools to denoise terabytes of fMRI scans. We studied how the hippocampus represents a person’s location as they navigate virtual environments.'],
  ['Technical Product Manager','AI and ML Products','I led three teams building AI agents in <a href="https://venturebeat.com/business/experian-becomes-first-personal-finance-app-integrated-with-google-gemini">Google Gemini</a>. For an assistant serving 7M+ consumers, I turned expert reviews into regression tests for each model release.'],
  ['Section Leader','<a href="https://www.stanford.edu/">Stanford University</a>','I taught weekly sections of <a href="https://stanforddaily.com/2026/09/28/creators-of-code-in-place-champion-human-connection-in-two-new-courses/">Probability for AI</a>, covering probability, statistics and the math behind transformers.'],
  ['Product Advisory Board','<a href="https://www.databricks.com/">Databricks</a>','I led discussions with industry partners in New York.']
];
const work = `<h1>Work and teaching</h1>
<div class="roles">${roles.map(([title,place,copy])=>`<article class="position"><div><h2>${title}</h2><span>${place}</span></div><p>${copy}</p></article>`).join('')}</div>
<section class="studies"><h2>Education</h2>
<dl><dt><a href="https://www.cs.columbia.edu/">Columbia University</a></dt><dd>M.S. Computer Science</dd>
<dt>UC San Diego and UCLA</dt><dd>Computer science and mathematics</dd>
<dt>UC Irvine</dt><dd>Phi Beta Kappa, elected as a junior</dd></dl></section>`;

export const pages = [
  ['home','Steven Yang','I train world models for robots, build 3D vision systems and study reinforcement learning for autonomous driving.',home],
  ['research','Research','Papers and experiments on physical AI, robot memory and model training.',research],
  ['work','Work and teaching','Research, teaching and engineering experience.',work]
];
