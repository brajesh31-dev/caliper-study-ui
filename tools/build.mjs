import {copyFile,mkdir,readFile,rm,writeFile} from 'node:fs/promises';
const controls=["comparator", "conversion", "register", "batch-gauge", "repeatability", "stack-limits", "shim-stack", "pin-gauge", "zero-correction", "pattern-spacing"];
const sha=process.env.GITHUB_SHA??null;
if(sha!==null&&!/^[0-9a-f]{40}$/.test(sha))throw new Error('Invalid source revision');
const {version}=JSON.parse(await readFile('package.json','utf8'));
await rm('dist',{recursive:true,force:true});
await mkdir('dist/docs',{recursive:true});
await mkdir('dist/examples/recording',{recursive:true});
for(const f of ['index.html','gallery.css','caliper-study-ui.js','LICENSE','NOTICE','README.md','ACCESSIBILITY.md','CHANGELOG.md','CONTRIBUTING.md','SECURITY.md','RELEASE.md','llm.txt','llms.txt','docs/API.md','docs/ARCHITECTURE.md','docs/VERIFICATION.md','docs/hero.svg','AUTHORS.md','MAINTAINERS.md','CODE_OF_CONDUCT.md','SUPPORT.md','PRIVACY.md','DISCLAIMER.md','COMPATIBILITY.md','INSTALL.md','QUICKSTART.md','docs/README.md','docs/MEASUREMENT.md','docs/TROUBLESHOOTING.md','docs/DESIGN_SYSTEM.md','docs/INTERACTION_SPEC.md','docs/ASSET_PIPELINE.md','docs/DEPENDENCY_POLICY.md','docs/PROJECT-CHECKLIST.md','examples/recording/index.html'])await copyFile(f,'dist/'+f);
for(const d of controls){
  await mkdir('dist/'+d);
  for(const f of ['index.html',d+'.js','README.md','LICENSE'])await copyFile(d+'/'+f,'dist/'+d+'/'+f);
}
await writeFile('dist/.nojekyll','');
await writeFile('dist/version.json',JSON.stringify({version,sha})+'\n');
