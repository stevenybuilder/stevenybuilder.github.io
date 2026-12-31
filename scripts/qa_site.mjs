import {createRequire} from 'node:module';
import {mkdirSync} from 'node:fs';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright-core');
const [out='output/qa',base='http://127.0.0.1:4173']=process.argv.slice(2);
mkdirSync(out,{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true});
const errors=[];
try {
  const page=await browser.newPage({reducedMotion:'reduce'});
  page.setDefaultTimeout(40000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400 && r.url().startsWith(base) && !r.url().includes('404.html'))errors.push(r.url())});
  for(const path of ['/','/research/','/work/','/404.html','/pick-it-up/']){
    const response=await page.goto(base+path,{waitUntil:'domcontentloaded',timeout:24000});
    assert(response.ok()||path==='/404.html');
    assert.equal(await page.locator('h1').count(),1);
    assert.equal(await page.locator('.mast .handle').count(),0);
    assert.equal(await page.locator('.mast .github').getAttribute('href'),'https://github.com/stevenybuilder');
    assert.equal(await page.locator('.map').count(),0);
    if(path==='/') await page.waitForSelector('.planet canvas.ready');
    for (const width of [1440,1101,1024,850,768,681,680,390,320]){
      await page.setViewportSize({width,height:915});
      const extra=await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);
      if(extra>0)errors.push([path,width,extra]);
      if(width===390||width===1440) await page.screenshot({path:out+'/'+(path.split('/')[1]||'home')+'-'+width+'.png'});
    }
    if(path==='/'){
      assert.equal(await page.locator('.project-row').count(),3);
      assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
      assert.equal(await page.locator('.mast nav a').count(),3);
      assert.equal(await page.locator('#more').count(),0);
      assert.equal(await page.locator('.relay').count(),3);
      assert.equal(await page.locator('.relay[data-pending]').count(),0);
      assert.equal(await page.locator('.rover').getAttribute('aria-label'),'Play rover once');
      const planet=page.locator('.planet canvas');
      await planet.press('ArrowRight');
      await page.waitForSelector('canvas[aria-valuenow="-68"]');
      const xy=await planet.boundingBox();
      await page.mouse.move(xy.x+20,xy.y+35);
      await page.mouse.down();
      await page.mouse.move(xy.x+53,xy.y+35,{steps:4});
      await page.mouse.up();
      await page.waitForSelector('canvas:not([aria-valuenow="-68"])');
      await page.locator('.theme').click();
      assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
      await page.locator('.paddle video').evaluate(async v=>{await v.play();v.pause()});
    }
    if(path==='/research/'){
      assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
      await page.locator('.theme').click();
    }
    if(path==='/pick-it-up/'){
      await page.waitForSelector('#dose-chart path, #dose-chart line',{state:'attached'});
      await page.locator('#dose-step').press('Home');
      await page.locator('#trajectory-step').press('End');
    }
    console.log(path, 'checked',errors);
  }
  for (const [old, destination] of [['/writing/', '/research/'], ['/about/', '/']]) {
    await page.goto(base+old);
    await page.waitForURL(base+destination);
  }
  await Promise.all([390,1360].map(async width=>{
    const scene=await browser.newPage({viewport:{width,height:880},reducedMotion:'no-preference',hasTouch:width===390});
    scene.on('pageerror',e=>errors.push(e.message));
    await scene.goto(base+'/',{waitUntil:'domcontentloaded'});
    const control=scene.locator('.rover');
    const trigger=()=>width===390?control.tap():control.click();
    const position=()=>scene.locator('.vehicle').getAttribute('transform');
    const initial=await position();
    assert.equal(await control.getAttribute('aria-label'),'Start rover');
    if(width===1360){
      await control.hover();
      assert.equal(await control.getAttribute('aria-label'),'Pause rover');
    } else {
      await scene.waitForFunction(()=>performance.now()>=4200);
      assert.equal(await position(),initial);
      await scene.waitForSelector('.rover[aria-label="Pause rover"]');
      assert.ok(await scene.evaluate(()=>performance.now()>=4990));
    }
    await scene.waitForFunction(()=>document.querySelectorAll('.relay[data-pending]').length===2);
    await trigger();
    assert.equal(await control.getAttribute('aria-label'),'Resume rover');
    const paused=await position();
    await scene.waitForTimeout(300);
    assert.equal(await position(),paused);
    await trigger();
    await scene.waitForFunction(()=>document.querySelectorAll('.relay[data-pending]').length===1);
    await scene.waitForFunction(()=>document.querySelectorAll('.relay[data-pending]').length===0);
    assert.notEqual(await position(),paused);
    await scene.waitForSelector('.rover[aria-label="Replay satellite connections"]');
    const parked=await position();
    await scene.mouse.move(0,0);
    await control.hover();
    await scene.waitForTimeout(1800);
    assert.equal(await position(),parked);
    assert.equal(await control.getAttribute('aria-label'),'Replay satellite connections');
    await trigger();
    assert.equal(await scene.locator('.relay[data-pending]').count(),3);
    console.log(width,'one pass, pause, parked state and manual replay verified');
    await scene.close();
  }));
  assert.deepEqual(errors,[]);
} finally {await browser.close()}
