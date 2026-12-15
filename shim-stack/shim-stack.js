const slug="shim-stack", title="Shim Stack", description="Choose up to three distinct shims closest to the desired lift. Ties favor undershoot, then fewer shims.", fields=[["target", "Desired lift mm", "0.42"], ["shims", "Available thicknesses (mm)", "0.05,0.1,0.2,0.35,0.5"]];
const art="<path d=\"M67 106h226v14H67Z\" fill=\"#5b8191\"/><path d=\"M81 92h198v10H81Z\" fill=\"#a27644\"/><path d=\"M99 75h162v13H99Z\" fill=\"#e7b968\"/><path class=\"accent\" d=\"M118 66h125V46H118Z\" fill=\"#bc945a\"/><path d=\"M48 47v73m-5-73h10m-10 73h10\" fill=\"none\" stroke=\"#b4d3d2\"/>";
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
export function calculateShimStack(v){const target=mm(v.target),a=series(v.shims);
 if(target<0||a.some(x=>x<=0))throw Error('Enter nonnegative lift and positive stock thicknesses.');
 let best={parts:[],total:0,error:target};
 const visit=(i,parts,total)=>{const error=Math.abs(target-total),cost=x=>x>target?1:0;
 if(error<best.error||(error===best.error&&(cost(total)<cost(best.total)||(cost(total)===cost(best.total)&&parts.length<best.parts.length))))best={parts,total,error};
 if(parts.length<3)for(let j=i;j<a.length;j++)visit(j+1,[...parts,a[j]],total+a[j]);};
 visit(0,[],0);return {...best,text:fmt(best.total)+' · '+(best.parts.map(fmt).join(' + ')||'no shim')+' · error '+fmt(best.error),label:'CLOSEST STOCK STACK'};}
const Element=globalThis.HTMLElement??class{};
export class CaliperShimStack extends Element{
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
 svg.recording .accent{animation:record 440ms ease-out}
 @keyframes record{0%{filter:brightness(1);transform:translateY(0)}30%{filter:brightness(1.38);transform:translateY(-3px)}100%{filter:brightness(1);transform:translateY(0)}}
 @media(prefers-reduced-motion:reduce){svg .cursor{transition:none}svg.recording .accent{animation:none}}
 </style><article><small>07 / INSTRUMENT</small><h2>${title}</h2><p>${description}</p>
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
   this.#draft=calculateShimStack(v);this.#read.value='Draft: '+this.#draft.text;
   this.#form.querySelector('[type=submit]').disabled=false;
   this.#indicator.querySelector('.label').textContent=this.#draft.label;
   const val=Object.values(this.#draft).find(x=>Number.isFinite(x))??0;
   this.#indicator.style.setProperty('--travel',Math.min(160,Math.abs(val)%181)+'px');
  }catch(e){
   this.#draft=null;this.#read.value=e.message;
   this.#form.querySelector('[type=submit]').disabled=true;
   this.#indicator.querySelector('.label').textContent='CHECK INPUTS';
  }
 }
}
if(globalThis.customElements&&!customElements.get('caliper-'+slug))customElements.define('caliper-'+slug,CaliperShimStack);
