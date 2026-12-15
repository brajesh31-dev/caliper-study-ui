const slug="pin-gauge", title="Pin Gauge", description="Choose the largest catalog pin no wider than the measured bore; report the remaining diametral clearance.", fields=[["bore", "Measured bore mm", "8.025"], ["catalog", "Pin diameters (mm)", "7.9,7.95,8,8.025,8.05"]];
const art="<defs><linearGradient id=\"ring\" x2=\"0\" y2=\"1\"><stop stop-color=\"#e3d29d\"/><stop offset=\".34\" stop-color=\"#826740\"/><stop offset=\".5\" stop-color=\"#c5a475\"/><stop offset=\"1\" stop-color=\"#5f4227\"/></linearGradient><linearGradient id=\"pin\" x2=\"0\" y2=\"1\"><stop stop-color=\"#f4d799\"/><stop offset=\".24\" stop-color=\"#ae7e4a\"/><stop offset=\".52\" stop-color=\"#efd2a3\"/><stop offset=\".93\" stop-color=\"#6a452b\"/><stop offset=\"1\" stop-color=\"#cf9e69\"/></linearGradient></defs><rect x=\"33\" y=\"25\" width=\"292\" height=\"105\" rx=\"13\" fill=\"#091a23\" stroke=\"#617784\"/><path d=\"M45 38h270m-270 81h270\" stroke=\"#456373\" opacity=\".8\"/><path d=\"M49 77h266\" stroke=\"#9ab5bb\" stroke-opacity=\".35\" stroke-dasharray=\"4 4\"/><circle cx=\"220\" cy=\"80\" r=\"46\" fill=\"#0b1720\"/><circle cx=\"218\" cy=\"77\" r=\"43\" fill=\"url(#ring)\" stroke=\"#ad9c72\"/><circle cx=\"218\" cy=\"77\" r=\"35\" fill=\"none\" stroke=\"#efcf98\" stroke-opacity=\".45\"/><circle cx=\"218\" cy=\"77\" r=\"26\" fill=\"#15252b\" stroke=\"#9d8865\" stroke-width=\"3\"/><circle cx=\"218\" cy=\"77\" r=\"23\" fill=\"#0b181e\" stroke=\"#51636a\"/><path d=\"M213 39l5-1 8 1m-9 74h8\" stroke=\"#f4d89d\" opacity=\".65\"/><g class=\"pin-home\"><g class=\"accent\"><path d=\"M52 65h142l10 7v10l-10 7H52q-13-12 0-24Z\" fill=\"#111d22\" transform=\"translate(0 3)\"/><path d=\"M52 65h142l10 7v10l-10 7H52q-13-12 0-24Z\" fill=\"url(#pin)\" stroke=\"#e4c491\"/><path d=\"M58 68v18m6-18v18m6-18v18m6-18v18m6-18v18\" stroke=\"#6f4928\" opacity=\".75\"/><path d=\"M93 70h99\" stroke=\"#f4d8a3\" opacity=\".68\"/></g></g><circle class=\"state-lamp\" cx=\"296\" cy=\"103\" r=\"4\" fill=\"#4a615f\"/><circle cx=\"295\" cy=\"102\" r=\"1\" fill=\"#fbe3bd\" opacity=\".7\"/>";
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
export function calculatePinGauge(v){const bore=mm(v.bore),a=series(v.catalog);
 if(bore<=0||a.some(x=>x<=0))throw Error('Enter positive diameters.');
 const fits=a.filter(x=>x<=bore),pin=fits.length?Math.max(...fits):null,clearance=pin===null?null:bore-pin;
 return {pin,clearance,text:pin===null?'No listed pin fits':fmt(pin)+' pin · '+fmt(clearance)+' clearance',label:'LARGEST FITTING PIN'};}
const Element=globalThis.HTMLElement??class{};
export class CaliperPinGauge extends Element{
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
 .pin-home{transform:translateX(var(--seat,0px));transition:transform 230ms cubic-bezier(.19,.62,.35,1)} svg[data-recorded=true] .state-lamp{fill:#b7deb8;filter:drop-shadow(0 0 2px #b8dcab)} svg.recording .accent{animation:record 440ms ease-out}
 @keyframes record{0%{filter:brightness(1);transform:translateX(-32px)}55%{filter:brightness(1.38);transform:translateX(1px)}100%{filter:brightness(1);transform:none}}
 @media(prefers-reduced-motion:reduce){svg .cursor,.pin-home,.dial-needle{transition:none}svg.recording .accent{animation:none}}
 </style><article><small>08 / INSTRUMENT</small><h2>${title}</h2><p>${description}</p>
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
   this.#draft=calculatePinGauge(v);this.#read.value='Draft: '+this.#draft.text;
   this.#form.querySelector('[type=submit]').disabled=false;
   this.#indicator.querySelector('.label').textContent=this.#draft.label;
   this.#indicator.style.setProperty('--seat',(this.#draft.pin===null?-18:Math.max(0,Math.min(14,14-this.#draft.clearance/20)))+'px');

   this.#indicator.style.setProperty('--travel',(this.#draft.pin===null?0:Math.min(150,this.#draft.clearance/2+80))+'px');
  }catch(e){
   this.#draft=null;this.#read.value=e.message;
   this.#form.querySelector('[type=submit]').disabled=true;
   this.#indicator.querySelector('.label').textContent='CHECK INPUTS';
  }
 }
}
if(globalThis.customElements&&!customElements.get('caliper-'+slug))customElements.define('caliper-'+slug,CaliperPinGauge);
