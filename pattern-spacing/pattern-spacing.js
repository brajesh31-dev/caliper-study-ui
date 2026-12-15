const slug="pattern-spacing", title="Pattern Spacing", description="Place equally spaced centers between explicit edge offsets. No center extends past the measured run.", fields=[["length", "Run length mm", "96"], ["left", "Start offset mm", "8"], ["right", "End offset mm", "12"], ["count", "Center count", "5"]];
const art="<defs><linearGradient id=\"steel\" x2=\"0\" y2=\"1\"><stop stop-color=\"#bccbc9\"/><stop offset=\".13\" stop-color=\"#6e8487\"/><stop offset=\".47\" stop-color=\"#364b52\"/><stop offset=\".83\" stop-color=\"#778884\"/><stop offset=\"1\" stop-color=\"#233840\"/></linearGradient><linearGradient id=\"brass\" x2=\"0\" y2=\"1\"><stop stop-color=\"#ecd09a\"/><stop offset=\".14\" stop-color=\"#b08957\"/><stop offset=\".5\" stop-color=\"#795034\"/><stop offset=\".84\" stop-color=\"#c09b62\"/><stop offset=\"1\" stop-color=\"#58412d\"/></linearGradient><linearGradient id=\"gloss\" x1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#e0e6c5\" stop-opacity=\".28\"/><stop offset=\".55\" stop-color=\"#c9ddc5\" stop-opacity=\".06\"/><stop offset=\"1\" stop-color=\"#f0ce90\" stop-opacity=\".24\"/></linearGradient><pattern id=\"grain\" width=\"13\" height=\"9\" patternUnits=\"userSpaceOnUse\"><path d=\"M1 1h4m3 2h5m-11 2h6m1 2h3\" stroke=\"#e7d3a0\" stroke-opacity=\".28\" stroke-width=\".35\"/></pattern></defs><rect x=\"39\" y=\"38\" width=\"282\" height=\"91\" rx=\"13\" fill=\"#071720\" transform=\"translate(0 5)\"/><rect x=\"39\" y=\"38\" width=\"282\" height=\"91\" rx=\"13\" fill=\"url(#steel)\" stroke=\"#97a9a0\"/><rect x=\"48\" y=\"47\" width=\"264\" height=\"70\" rx=\"8\" fill=\"#132c34\" stroke=\"#33464b\"/><path d=\"M57 72h246v33H57Z\" fill=\"url(#brass)\" stroke=\"#e2c58c\"/><path d=\"M57 72h246v33H57Z\" fill=\"url(#grain)\" opacity=\".8\"/><path d=\"M58 88h243\" stroke=\"#553b25\" stroke-dasharray=\"3 3\" opacity=\".85\"/><g data-centers></g><path class=\"accent\" data-pitch d=\"M58 65h244\" stroke=\"#d9d9b2\" fill=\"none\"/><text x=\"180\" y=\"60\" text-anchor=\"middle\">PITCH</text>";
const mm=raw=>{
 const s=String(raw).trim();
 if(!/^[+-]?(?:[0-9]{1,5}(?:\.[0-9]{1,3})?|\.[0-9]{1,3})$/.test(s))throw Error('Enter dimensions in millimeters with at most 3 decimals.');
 return Math.round(Number(s)*1000);
};
const series=s=>{
 const parts=String(s).split(','); if(parts.length>24)throw Error('Use at most 24 values.');
 return parts.map(mm);
};
const fmt=x=>(x/1000).toFixed(3)+' mm';
export function calculatePatternSpacing(v){const length=mm(v.length),a=mm(v.left),b=mm(v.right),count=Number(v.count),span=length-a-b;
 if(!Number.isInteger(count)||count<2||count>24||a<0||b<0||span<=0)throw Error('Use 2–24 centers and offsets leaving a positive span.');
 const pitch=span/(count-1),centers=Array.from({length:count},(_,i)=>a+pitch*i);
 return {pitch,centers,text:fmt(pitch)+' pitch · centers '+centers.map(x=>fmt(x).replace(' mm','')).join(', ')+' mm',label:'CENTER-TO-CENTER PITCH'};}
const Element=globalThis.HTMLElement??class{};
export class CaliperPatternSpacing extends Element{
 #form; #read; #applied; #draft=null; #saved=null; #indicator;
 constructor(){
  super(); const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>
 :host{display:block;min-width:0;color:#e5e1d1;font:1rem/1.4 system-ui,sans-serif}
 article{background:#173446;padding:clamp(1rem,2.6vw,1.65rem);border:1px solid #658293}
 small{text-transform:uppercase;letter-spacing:.15em;color:#f2c489;font-family:monospace} h2{font:2rem/1 Georgia,serif;margin:.45rem 0}p{margin:.4rem 0 1rem}
 svg{display:block;width:100%;max-height:14rem;background:radial-gradient(ellipse at 42% 16%,#314650,#10242e 75%);border:1px solid #68787c;border-radius:.65rem;margin:.85rem 0;box-shadow:inset 0 1px #9aaba160,0 .25rem .55rem #0a171c5e}
 svg text{fill:#f4d6a7;letter-spacing:1px;font:9px monospace} svg .cursor{visibility:hidden;opacity:.68;transform:translateX(var(--travel,0px));transition:transform 300ms cubic-bezier(.2,.7,.3,1)}
 label{display:block;margin-bottom:.65rem}input{display:block;width:100%;box-sizing:border-box;background:#102737;border:1px solid #8fafbc;color:#ffefd0;font:inherit;min-height:44px;padding:.45rem .62rem;margin-top:.2rem}
 .buttons{display:flex;gap:.55rem;flex-wrap:wrap}button{border:1px solid #e1ac69;background:#f0c578;color:#122738;font:inherit;padding:.35rem .7rem;min-height:44px;cursor:pointer}button:last-child{background:transparent;color:#f5c77e}
 button:disabled{opacity:.5;cursor:default} :is(button,input):focus-visible{outline:3px solid #ffc879;outline-offset:3px}
 output{display:block;margin-top:.75rem;overflow-wrap:anywhere}.saved{color:#b9d7db}.accent{transform-box:fill-box;transform-origin:center}
 svg.recording .accent{animation:record 440ms ease-out}
 @keyframes record{0%{filter:brightness(1);transform:scaleX(.5)}55%{filter:brightness(1.38);transform:scaleX(1.04)}100%{filter:brightness(1);transform:none}}
 @media(prefers-reduced-motion:reduce){svg .cursor{transition:none}svg.recording .accent{animation:none}}
 </style><article><small>10 / INSTRUMENT</small><h2>${title}</h2><p>${description}</p>
 <svg viewBox="0 0 360 167" aria-hidden="true"><path d="M16 16h328v135H16Z" fill="none" stroke="#638391"/>
 <path d="M23 26h12m-12 0v12m314-12h-12m12 0v12" stroke="#80a3ad"/>${art}<path class="cursor" d="M38 142h34m-34-3v6m34-6v6" stroke="#edc589"/><text x="319" y="145" text-anchor="end" class="label"></text></svg>
 <form><div class="fields"></div><div class="buttons"><button type="submit">Record result</button><button type="button" class="reset">Reset draft</button></div></form>
 <output class="read" role="status"></output><output class="saved"></output></article>`;
  this.#form=root.querySelector('form');this.#read=root.querySelector('.read');this.#applied=root.querySelector('.saved');this.#indicator=root.querySelector('svg');
  for(const [key,label,start] of fields){
   const row=document.createElement('label'),control=document.createElement('input');
   row.append(label);control.name=key;control.defaultValue=start;control.autocomplete='off';control.spellcheck=false;
   row.append(control);root.querySelector('.fields').append(row);
  }
  this.#form.addEventListener('input',()=>this.#update());
  this.#form.addEventListener('submit',e=>{
   e.preventDefault(); this.#update(); if(!this.#draft)return;
   this.#saved=structuredClone(this.#draft);this.#applied.value='Recorded: '+this.#saved.text;
   this.#indicator.classList.remove('recording');void this.#indicator.getBoundingClientRect();this.#indicator.classList.add('recording');
   this.dispatchEvent(new CustomEvent('caliper-record',{detail:this.recorded,bubbles:true,composed:true}));
  });
  root.querySelector('.reset').addEventListener('click',()=>{this.#form.reset();this.#update();});
  this.#applied.value='Nothing recorded yet.'; this.#update();
 }
 get draft(){return this.#draft===null?null:structuredClone(this.#draft)}
 get recorded(){return this.#saved===null?null:structuredClone(this.#saved)}
 #update(){
  try{
   const v=Object.fromEntries(new FormData(this.#form));
   this.#draft=calculatePatternSpacing(v);this.#read.value='Draft: '+this.#draft.text;
   this.#form.querySelector('[type=submit]').disabled=false;
   this.#indicator.querySelector('.label').textContent=this.#draft.label;
   const length=mm(v.length);const bank=this.#indicator.querySelector('[data-centers]');bank.replaceChildren();const xs=this.#draft.centers.map(c=>59+242*c/length);for(const x of xs){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');for(const [k,val] of Object.entries({cx:x,cy:88,r:Math.min(5,102/xs.length),fill:'#14242b',stroke:'#f6d996'}))c.setAttribute(k,val);bank.append(c);}this.#indicator.querySelector('[data-pitch]').setAttribute('d','M'+xs[0]+' 64H'+xs.at(-1)+'M'+xs[0]+' 60v8M'+xs[1]+' 60v8');
   this.#indicator.style.setProperty('--travel',(Math.min(150,this.#draft.centers.length*6))+'px');
  }catch(e){
   this.#draft=null;this.#read.value=e.message;
   this.#form.querySelector('[type=submit]').disabled=true;
   this.#indicator.querySelector('.label').textContent='CHECK INPUTS';
  }
 }
}
if(globalThis.customElements&&!customElements.get('caliper-'+slug))customElements.define('caliper-'+slug,CaliperPatternSpacing);
