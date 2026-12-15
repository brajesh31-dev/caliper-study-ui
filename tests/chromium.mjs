import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {mkdir,readFile} from 'node:fs/promises';
import {join,resolve,sep} from 'node:path';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=resolve('dist');
const server=createServer(async(req,res)=>{
 try{
  const route=new URL(req.url,'http://127.0.0.1').pathname;
  const file=resolve(root,'.'+route+(route.endsWith('/')?'index.html':''));
  if(!file.startsWith(root+sep))return res.writeHead(404).end();
  const ext=file.split('.').at(-1);
  res.setHeader('Content-Type',({html:'text/html',css:'text/css',js:'text/javascript',svg:'image/svg+xml'})[ext]||'text/plain');
  res.end(await readFile(file));
 }catch{res.writeHead(404).end()}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port;
const proof=process.env.PROJECT_EVIDENCE;
if(proof)await mkdir(proof,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_BIN,args:['--no-sandbox']});
const errors=[];

try{
 const p=await browser.newPage({viewport:{width:1240,height:980}});p.on('pageerror',e=>errors.push(String(e)));
 assert.equal((await p.goto(base+'/')).status(),200);
 assert.deepEqual(await (await p.request.get(base+'/version.json')).json(),{version:'1.0.0',sha:process.env.GITHUB_SHA??null});
 const jaw=p.locator('caliper-comparator'),act=jaw.getByRole('textbox',{name:'Actual'}),button=jaw.getByRole('button',{name:'Clamp and record result'});
 await act.fill('24.051');assert.match(await jaw.getByRole('status').textContent(),/Outside band/);
 await act.fill('23.950');assert.match(await jaw.getByRole('status').textContent(),/Within band/);
 await act.fill('23.949');assert.match(await jaw.getByRole('status').textContent(),/Outside band/);
 await act.fill('invalid');assert.equal(await button.isDisabled(),true);
 await act.fill('24.050');assert.match(await jaw.getByRole('status').textContent(),/Within band/);
 assert.equal(await jaw.evaluate(e=>e.value),null);
 const bed=jaw.locator('.bed');
 if(proof)await bed.screenshot({path:join(proof,'jaw-preload.png')});
 const press=await button.boundingBox();
 await p.mouse.move(press.x+press.width/2,press.y+press.height/2);
 await p.mouse.down();await p.mouse.move(press.x+press.width/2,press.y+press.height/2+11);
 assert.equal(await bed.getAttribute('data-press'),'true');
 assert.equal(await jaw.evaluate(e=>e.value),null);
 await p.waitForFunction(()=>document.querySelector('caliper-comparator').shadowRoot.querySelector('.pressure').getAnimations().length===0);
 assert.ok((await jaw.locator('.pressure').evaluate(e=>new DOMMatrix(getComputedStyle(e).transform).m41))<-9);
 if(proof)await bed.screenshot({path:join(proof,'jaw-pressure-contact.png')});
 await p.mouse.up();assert.equal(await bed.getAttribute('data-press'),'false');assert.equal(await bed.getAttribute('data-result'),'pass');
 await button.press('Enter');
 const motion=await jaw.evaluate(async e=>{
  const drive=e.shadowRoot.querySelector('.drive');const clamp=drive.getAnimations().find(a=>a.animationName==='seat');
  if(!clamp)throw Error('Clamp animation not found');
  clamp.pause();await clamp.ready;
  const result=[0,132,376,488,660].map(t=>{clamp.currentTime=t;return new DOMMatrix(getComputedStyle(drive).transform).m41});clamp.currentTime=376;return result;
 });
 assert.ok(Math.abs(motion[0])<.02&&motion[1]>12&&motion[2]<-6&&motion[3]>1.5&&Math.abs(motion[4])<.02,JSON.stringify(motion));
 assert.deepEqual(await jaw.evaluate(e=>e.value),{nominal:24000,actual:24050,tolerance:50,deviation:50,within:true});
 if(proof)await bed.screenshot({path:join(proof,'jaw-recoil.png')});
 await jaw.locator('.drive').evaluate(e=>e.getAnimations().find(a=>a.animationName==='seat')?.finish());
 assert.equal(await bed.getAttribute('data-result'),'pass');
 if(proof)await bed.screenshot({path:join(proof,'jaw-settled-result.png')});
 const conv=p.locator('caliper-conversion'),amount=conv.getByRole('textbox',{name:'Input dimension'}),unit=conv.getByRole('combobox',{name:'Input unit'});
 assert.match(await conv.getByRole('status').textContent(),/Exact: 1 in.*1\.0000/);
 await amount.fill('1');assert.ok(Math.abs((await conv.locator('[data-carriage]').evaluate(e=>parseFloat(e.closest('svg').style.getPropertyValue('--slide'))))-210*5/127)<1e-8);
 assert.match(await conv.getByRole('status').textContent(),/Exact: 5\/127 in.*0\.0394/);
 await unit.press('ArrowDown');assert.match(await conv.getByRole('status').textContent(),/Exact: 127\/5 mm.*25\.4000/);
 const reg=p.locator('caliper-register'),name=reg.getByRole('textbox',{name:'Dimension name'}),size=reg.getByRole('textbox',{name:'Millimeters'});
 await name.fill('Pin');await size.fill('3.025');await size.press('Enter');
 await name.fill('pin');await size.fill('3');await size.press('Enter');
 assert.equal((await reg.evaluate(e=>e.value)).length,1);
 assert.equal(await reg.locator('[data-labels] .tag').count(),1);
 assert.equal(await reg.locator('[data-measure]').getAttribute('d'),'M39 52h10.05');
 await reg.getByRole('button',{name:'Edit Pin'}).click();await name.fill('Pin A');await name.press('Escape');
 assert.deepEqual(await reg.evaluate(e=>e.value),[{id:1,label:'Pin',size:'3.025'}]);
 await reg.getByRole('button',{name:'Edit Pin'}).click();await name.fill('Pin A');await name.press('Enter');
 assert.deepEqual(await reg.evaluate(e=>e.value),[{id:1,label:'Pin A',size:'3.025'}]);
 await reg.getByRole('button',{name:'Undo last change'}).press('Enter');assert.equal((await reg.evaluate(e=>e.value))[0].label,'Pin');
 await reg.getByRole('button',{name:'Remove Pin'}).click();assert.deepEqual(await reg.evaluate(e=>e.value),[]);
 await reg.getByRole('button',{name:'Undo last change'}).click();assert.equal((await reg.evaluate(e=>e.value))[0].id,1);
 const extended=['batch-gauge','repeatability','stack-limits','shim-stack','pin-gauge','zero-correction','pattern-spacing'];
 const galleryGeometry=[
 ['batch-gauge','measurements','24,24.051','[data-pass]','width',121],
 ['repeatability','readings','24,24.1','[data-span]','width',2+100/24050*520],
 ['stack-limits','minus','.1,.05,.02','[data-low]','width',110*170/460],
 ['shim-stack','target','.35','[data-shims] rect','height',46],
 ['pattern-spacing','count','4','[data-centers] circle','cx',59+242*8/96],
 ];
 for(const [route,key,value,target,attr,expected] of galleryGeometry){
  const card=p.locator('caliper-'+route);await card.locator('input[name="'+key+'"]').fill(value);
  assert.ok(Math.abs(Number(await card.locator(target).first().getAttribute(attr))-expected)<1e-6,route+' calculated geometry');
 }
 const pin=p.locator('caliper-pin-gauge');await pin.locator('input[name=bore]').fill('8.075');
 assert.equal(await pin.locator('svg').evaluate(e=>e.style.getPropertyValue('--seat')),'12.75px');
 const zero=p.locator('caliper-zero-correction');await zero.locator('input[name=zero]').fill('-.01');
 assert.equal(await zero.locator('svg').evaluate(e=>e.style.getPropertyValue('--needle')),'-14deg');
 for(const route of extended){
   const card=p.locator('caliper-'+route);
   await card.getByRole('button',{name:'Record result'}).press('Enter');
   assert.ok(await card.evaluate(e=>e.recorded));
   assert.ok(await card.locator('svg').evaluate(e=>e.getAnimations({subtree:true}).some(a=>a.animationName==='record')));
   const before=await card.evaluate(e=>e.recorded);
   await card.locator('input').first().fill('invalid');
   assert.equal(await card.evaluate(e=>e.draft),null);
   assert.equal(await card.getByRole('button',{name:'Record result'}).isDisabled(),true);
   assert.deepEqual(await card.evaluate(e=>e.recorded),before);
   await card.getByRole('button',{name:'Reset draft'}).press('Enter');
   assert.ok(await card.evaluate(e=>e.draft));
 }
 for(const [route,tag] of [['comparator','caliper-comparator'],['conversion','caliper-conversion'],['register','caliper-register'],...extended.map(k=>[k,'caliper-'+k])]){
  assert.equal((await p.goto(base+'/'+route+'/')).status(),200);await p.locator(tag).locator('h2').waitFor();
  assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('main > *')].filter(e=>e.tagName.includes('-')).map(e=>e.localName)),[tag]);
  if(proof){
   const card=p.locator(tag);
   if(route==='comparator'){
    await card.getByRole('button',{name:'Clamp and record result'}).click();
    await card.locator('.drive').evaluate(e=>e.getAnimations().find(a=>a.animationName==='seat')?.finish());
   }else if(route==='register'){
    await card.getByRole('textbox',{name:'Dimension name'}).fill('Guide pin');
    await card.getByRole('textbox',{name:'Millimeters'}).fill('3.025');
    await card.getByRole('button',{name:'Add dimension'}).click();
    await card.getByRole('textbox',{name:'Dimension name'}).fill('Slide');
    await card.getByRole('textbox',{name:'Millimeters'}).fill('18.2');
    await card.getByRole('button',{name:'Add dimension'}).click();
   }else if(route!=='conversion'){
    await card.getByRole('button',{name:'Record result'}).click();
   }
   await card.locator('svg').screenshot({path:join(proof,route+'-settled.png'),animations:'disabled'});
  }
 }
 const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
 const m=await ctx.newPage();m.on('pageerror',e=>errors.push(String(e)));await m.goto(base+'/');
 const mj=m.locator('caliper-comparator'),ma=mj.getByRole('textbox',{name:'Actual'});
 await ma.tap();await ma.fill('24.100');await mj.getByRole('button',{name:'Clamp and record result'}).tap();
 assert.equal((await mj.evaluate(e=>e.value)).within,false);assert.equal(await mj.locator('svg').getAttribute('data-stage'),'rest');
 assert.equal(await m.evaluate(()=>document.documentElement.scrollWidth),390);
 const mr=m.locator('caliper-register');await mr.getByRole('textbox',{name:'Dimension name'}).fill('Touch pin');await mr.getByRole('textbox',{name:'Millimeters'}).fill('2.55');await mr.getByRole('button',{name:'Add dimension'}).tap();
 assert.equal((await mr.evaluate(e=>e.value))[0].id,1);
 assert.equal(await mj.locator('.bed').getAttribute('data-result'),'fail');
 if(proof)await mj.locator('.bed').screenshot({path:join(proof,'jaw-mobile-reduced.png')});
 for(const route of extended){
  assert.equal((await m.goto(base+'/'+route+'/')).status(),200);
  const card=m.locator('caliper-'+route);
  await card.getByRole('button',{name:'Record result'}).tap();
  assert.ok(await card.evaluate(e=>e.recorded));
  assert.equal(await card.locator('svg').evaluate(e=>e.getAnimations({subtree:true}).some(a=>a.animationName==='record')),false);
  assert.equal(await m.evaluate(()=>document.documentElement.scrollWidth),390);
 }
 await ctx.close();
 assert.equal((await p.goto(base+'/examples/recording/')).status(),200);
 const example=p.locator('caliper-batch-gauge'),summary=p.locator('#record');
 const readings=example.locator('input[name=measurements]');
 await readings.fill('23.949,23.950,24,24.050,24.051');
 assert.match(await summary.textContent(),/No batch recorded/);
 await example.getByRole('button',{name:'Record result'}).press('Enter');
 assert.equal(await summary.textContent(),'Recorded: 3 within tolerance; 2 outside.');
 await readings.fill('invalid');
 assert.equal(await example.getByRole('button',{name:'Record result'}).isDisabled(),true);
 await example.getByRole('button',{name:'Reset draft'}).press('Enter');
 assert.equal(await summary.textContent(),'Recorded: 3 within tolerance; 2 outside.');
 assert.deepEqual(errors,[]);
 console.log('Chromium verified eleven built routes, exact math boundaries and register operations, real jaw frames, native keyboard and 390px touch/reduced.');
}finally{await browser.close();server.close()}
