const slug="zero-correction", title="Zero Correction", description="Subtract a signed zero error from an indicated value. Review the result as a draft and apply only when appropriate.", fields=[["reading", "Indicated value mm", "24.006"], ["zero", "Signed zero error mm", "0.008"]];
const art="<defs><linearGradient id=\"case\" x2=\"0\" y2=\"1\"><stop stop-color=\"#c4b799\"/><stop offset=\".1\" stop-color=\"#8f754e\"/><stop offset=\".52\" stop-color=\"#5c4934\"/><stop offset=\".86\" stop-color=\"#b49a64\"/><stop offset=\"1\" stop-color=\"#543923\"/></linearGradient><radialGradient id=\"dial\"><stop stop-color=\"#e7d3a7\"/><stop offset=\".86\" stop-color=\"#cfb67e\"/><stop offset=\"1\" stop-color=\"#a18656\"/></radialGradient><linearGradient id=\"glass\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff7d9\" stop-opacity=\".28\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><rect x=\"47\" y=\"30\" width=\"266\" height=\"96\" rx=\"15\" fill=\"#10242e\" stroke=\"#586b70\"/><path d=\"M60 41h240m-240 74h240\" stroke=\"#80958d\" stroke-opacity=\".55\"/><circle cx=\"182\" cy=\"83\" r=\"57\" fill=\"#0b171d\"/><circle cx=\"180\" cy=\"78\" r=\"56\" fill=\"url(#case)\" stroke=\"#bda77e\"/><circle cx=\"180\" cy=\"78\" r=\"49\" fill=\"#493e2b\" stroke=\"#e8c480\"/><circle cx=\"180\" cy=\"78\" r=\"43\" fill=\"url(#dial)\" stroke=\"#93714e\"/><path d=\"M143 81h7m-1-19 7 5m6-17 4 7m14-18v11m18 0-4 7m17 5-7 5m13 14h-7\" stroke=\"#594638\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M142 79a38 38 0 0 1 57-33l-37 67a37 37 0 0 1-20-34Z\" fill=\"url(#glass)\"/><g class=\"dial-needle\"><g class=\"accent\"><path d=\"M177 84l3-31 3 31z\" fill=\"#ad5531\" stroke=\"#613724\" stroke-width=\".6\"/></g></g><circle cx=\"180\" cy=\"82\" r=\"5\" fill=\"url(#case)\" stroke=\"#725033\"/><circle cx=\"179\" cy=\"81\" r=\"1.5\" fill=\"#efd19d\"/><path d=\"M131 114h-47m145 0h51\" stroke=\"#9cb1ac\" opacity=\".58\"/><circle class=\"state-lamp\" cx=\"285\" cy=\"111\" r=\"4\" fill=\"#4a615f\"/>";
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
export function calculateZeroCorrection(v){const reading=mm(v.reading),zero=mm(v.zero),corrected=reading-zero;
 return {reading,zero,corrected,text:fmt(reading)+' − ('+fmt(zero)+') = '+fmt(corrected),label:'OFFSET SUBTRACTED'};}
const Element=globalThis.HTMLElement??class{};
export class CaliperZeroCorrection extends Element{
 #form; #read; #applied; #draft=null; #saved=null; #indicator;
 constructor(){
  super(); const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>
 :host{display:block;min-width:0;color:#e5e1d1;font:1rem/1.4 system-ui,sans-serif}
 article{background:#173446;padding:clamp(1rem,2.6vw,1.65rem);border:1px solid #658293}
 small{text-transform:uppercase;letter-spacing:.15em;color:#f2c489;font-family:monospace} h2{font:2rem/1 Georgia,serif;margin:.45rem 0}p{margin:.4rem 0 1rem}
 svg{display:block;width:100%;max-height:14rem;background:#102737;border:1px solid #597a8c;border-radius:.35rem;margin:.85rem 0}
 svg text{fill:#f4d6a7;letter-spacing:1px;font:9px monospace} svg .cursor{opacity:.68;transform:translateX(var(--travel,0px));transition:transform 300ms cubic-bezier(.2,.7,.3,1)}
 label{display:block;margin-bottom:.65rem}input{display:block;width:100%;box-sizing:border-box;background:#102737;border:1px solid #8fafbc;color:#ffefd0;font:inherit;min-height:44px;padding:.45rem .62rem;margin-top:.2rem}
 .buttons{display:flex;gap:.55rem;flex-wrap:wrap}button{border:1px solid #e1ac69;background:#f0c578;color:#122738;font:inherit;padding:.35rem .7rem;min-height:44px;cursor:pointer}button:last-child{background:transparent;color:#f5c77e}
 button:disabled{opacity:.5;cursor:default} :is(button,input):focus-visible{outline:3px solid #ffc879;outline-offset:3px}
 output{display:block;margin-top:.75rem;overflow-wrap:anywhere}.saved{color:#b9d7db}.accent{transform-box:fill-box;transform-origin:center}
 .dial-needle{transform-origin:180px 82px;transform:rotate(var(--needle,0deg));transition:transform 300ms cubic-bezier(.2,.7,.4,1)} svg[data-recorded=true] .state-lamp{fill:#b7deb8;filter:drop-shadow(0 0 2px #b8dcab)} svg.recording .accent{animation:record 440ms ease-out}
 @keyframes record{0%{filter:brightness(1);transform:rotate(-23deg)}55%{filter:brightness(1.38);transform:rotate(6deg)}100%{filter:brightness(1);transform:none}}
 @media(prefers-reduced-motion:reduce){svg .cursor,.pin-home,.dial-needle{transition:none}svg.recording .accent{animation:none}}
 </style><article><small>09 / INSTRUMENT</small><h2>${title}</h2><p>${description}</p>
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
   this.#indicator.dataset.recorded='true';this.#indicator.classList.remove('recording');void this.#indicator.getBoundingClientRect();this.#indicator.classList.add('recording');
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
   this.#draft=calculateZeroCorrection(v);this.#read.value='Draft: '+this.#draft.text;
   this.#form.querySelector('[type=submit]').disabled=false;
   this.#indicator.querySelector('.label').textContent=this.#draft.label;
   this.#indicator.style.setProperty('--needle',Math.max(-64,Math.min(64,this.#draft.zero*1.4))+'deg');

   this.#indicator.style.setProperty('--travel',(Math.max(0,Math.min(150,75+this.#draft.zero/2)))+'px');
  }catch(e){
   this.#draft=null;this.#read.value=e.message;
   this.#form.querySelector('[type=submit]').disabled=true;
   this.#indicator.querySelector('.label').textContent='CHECK INPUTS';
  }
 }
}
if(globalThis.customElements&&!customElements.get('caliper-'+slug))customElements.define('caliper-'+slug,CaliperZeroCorrection);
