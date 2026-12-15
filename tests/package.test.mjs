import {test} from 'node:test';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,mkdirSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import assert from 'node:assert/strict';
const slugs=["comparator", "conversion", "register", "batch-gauge", "repeatability", "stack-limits", "shim-stack", "pin-gauge", "zero-correction", "pattern-spacing"];
for(const [dir,tags] of [...slugs.map(s=>[s,['caliper-'+s]]),['.',slugs.map(s=>'caliper-'+s)]]){
 test(dir+' installs offline and registers only its intended elements',()=>{
  const t=mkdtempSync(join(tmpdir(),'caliper-consumer-'));
  try{
   const [archive]=JSON.parse(execFileSync('npm',['pack','--ignore-scripts','--json','--pack-destination',t],{cwd:resolve(dir),encoding:'utf8'}));
   assert.ok(archive.files.some(f=>f.path==='LICENSE'));
   assert.ok(!archive.files.some(f=>f.path.startsWith('tests/')||f.path.endsWith('.html')));
   const consumer=join(t,'consumer');mkdirSync(consumer);
   const env={...process.env,PKG:archive.name};
   execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund','--no-save',join(t,archive.filename)],{cwd:consumer,env});
   const result=execFileSync(process.execPath,['--input-type=module','-e',`const tags=[];globalThis.HTMLElement=class{};globalThis.customElements={get:k=>tags.includes(k),define:k=>tags.push(k)};await import(process.env.PKG);console.log(JSON.stringify(tags))`],{cwd:consumer,env,encoding:'utf8'});
   assert.deepEqual(JSON.parse(result),tags);
  }finally{rmSync(t,{recursive:true,force:true})}
 })
}
test('gallery and standalone demos have source targets',()=>{
 for(const slug of slugs){assert.ok(readFileSync('index.html','utf8').includes('<caliper-'+slug+'>'));assert.ok(readFileSync(slug+'/index.html','utf8').includes('./'+slug+'.js'));}
 for(const [file,tag] of [['index.html','<caliper-comparator>'],['comparator/index.html','./comparator.js'],['conversion/index.html','./conversion.js'],['register/index.html','./register.js'],['llms.txt','docs/API.md']])assert.ok(readFileSync(file,'utf8').includes(tag));
});
