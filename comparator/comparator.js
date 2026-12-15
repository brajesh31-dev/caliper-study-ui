// Convert validated decimal millimeters to integer thousandths without a float tolerance.
const milli=s=>{const m=/^(\d{1,4})(?:\.(\d{1,3}))?$/.exec(String(s));return m?Number(m[1])*1000+Number((m[2]??'').padEnd(3,'0')):null};
export function compare(nominal,actual,tolerance){
 const [n,a,t]=[nominal,actual,tolerance].map(milli);if([n,a,t].includes(null))return null;
 return {nominal:n,actual:a,tolerance:t,deviation:a-n,within:Math.abs(a-n)<=t};
}
const ticks=Array.from({length:43},(_,i)=>'M'+(60+i*9)+' 117v'+(i%5===0?16:7)).join(' ');
export class CaliperComparator extends HTMLElement{
 #root;#value=null;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});
  this.#root.innerHTML=`<style>
  :host{display:block;background:#15334a;color:#f0e9d8;padding:clamp(1rem,3vw,1.75rem);font:15px/1.45 system-ui;color-scheme:dark}*{box-sizing:border-box}
  h2{font:normal clamp(1.85rem,5vw,3rem)/1 Georgia,serif;margin:.4rem 0}small,legend{font:700 .75rem ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}p{margin:.65rem 0}
  fieldset{padding:0;margin:0;border:0;display:grid;gap:.65rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,8rem),1fr))}legend{margin-bottom:.55rem}label{display:grid;gap:.25rem}input,button{font:inherit;min-height:44px;color:#f8f0db;border:1px solid #7797ad;background:#132a3c;border-radius:3px;padding:.4rem .65rem}button{background:#e0bc7b;color:#231b10;cursor:pointer;margin:.4rem 0}button:disabled{opacity:.55;cursor:default}input{width:100%;min-width:0}input[aria-invalid=true]{border:2px solid #ffb09a}:focus-visible{outline:3px solid #ffd1a3;outline-offset:3px}
  svg{width:100%;max-height:390px;background:#0d263c;display:block;margin:1rem 0;border:1px solid #50778d}svg[data-valid=false] .specimen{opacity:.13}
  .jaw{transition:transform .22s ease-out}.drive{animation-duration:660ms;animation-fill-mode:both}[data-stage=clamp] .drive{animation-name:seat}
  @keyframes seat{0%{transform:translateX(0)}20%{transform:translateX(13px)}57%{transform:translateX(-7px)}74%{transform:translateX(2px)}100%{transform:translateX(0)}}
  @media(prefers-reduced-motion:reduce){.jaw,.drive{animation:none!important;transition:none!important}}
  </style><section aria-label="Tolerance band comparator"><small>01 · Set / compare</small><h2>Jaw study</h2><p>Compare the measured part with its nominal dimension. The upper and lower limits count as in band.</p>
  <fieldset><legend>Dimensions in millimeters · up to 3 decimals</legend><label>Nominal<input id="n" type="text" inputmode="decimal" value="24.000"></label><label>Actual<input id="a" type="text" inputmode="decimal" value="24.025"></label><label>Tolerance (±)<input id="t" type="text" inputmode="decimal" value="0.050"></label></fieldset>
  <svg viewBox="0 0 500 242" aria-hidden="true" data-stage="rest">
   <defs><pattern id="grid" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0v18" fill="none" stroke="#59849c" stroke-opacity=".35" stroke-width=".55"/></pattern><linearGradient id="brass" x2="0" y2="1"><stop stop-color="#f0c982"/><stop offset=".45" stop-color="#af793f"/><stop offset="1" stop-color="#7b4927"/></linearGradient><linearGradient id="enamel" x2="0" y2="1"><stop stop-color="#a9d0e0"/><stop offset="1" stop-color="#294c68"/></linearGradient></defs>
   <path fill="url(#grid)" d="M0 0h500v242H0Z"/><path d="M34 85h430v50H34Z" fill="#365772" stroke="#7393a7"/><path d="M43 94h416m-416 32h416" fill="none" stroke="#617e91"/>
   <path d="${ticks}" fill="none" stroke="#b3c9cf"/><path d="M47 72h56v116H72v-36H47Z" fill="url(#brass)" stroke="#e8b775"/>
   <g class="specimen"><path id="blank" d="M103 151h206v28H103Z" fill="url(#enamel)" stroke="#87b7cc"/><path d="M134 209h244" stroke="#9fb7c8" stroke-dasharray="3 5"/><path id="band" fill="#77b2a4" opacity=".63" d="M223 204h66v10h-66Z"/><circle id="marker" cx="267" cy="209" r="5" fill="#f1c982" stroke="#423325"/></g>
   <g class="jaw"><g class="drive"><path d="M291 72h63v81h-31v35h-32Z" fill="url(#brass)" stroke="#e8b775"/><path d="M303 82h39v47h-39Z" fill="#182d3b" stroke="#edbc7b"/><path d="M309 93h27m-27 7h21m-21 7h27m-27 7h21" stroke="#92b2bf"/></g></g>
  </svg><button>Clamp and record result</button><p role="status"></p></section>`;
  this.#root.addEventListener('input',()=>this.#paint('preview'));
  this.#root.querySelector('button').onclick=()=>{const result=this.#measure();if(!result)return;this.#value=result;this.#paint('clamp');this.dispatchEvent(new CustomEvent('caliper-clamp',{detail:this.value,bubbles:true,composed:true}))};
  this.#root.querySelector('.drive').onanimationend=()=>{const svg=this.#root.querySelector('svg');if(svg.dataset.stage==='clamp')svg.dataset.stage='rest'};
  this.#paint('rest');
 }
 get value(){return this.#value&&{...this.#value}}
 #measure(){return compare(...['n','a','t'].map(k=>this.#root.getElementById(k).value))}
 #paint(stage){
  const r=this.#measure(),svg=this.#root.querySelector('svg'),btn=this.#root.querySelector('button');
  for(const k of ['n','a','t']){const e=this.#root.getElementById(k);e.setAttribute('aria-invalid',String(milli(e.value)===null))}
  btn.disabled=!r;svg.dataset.valid=String(!!r);
  if(stage==='clamp'&&svg.dataset.stage==='clamp'){svg.dataset.stage='rest';void svg.getBoundingClientRect()}
  svg.dataset.stage=stage==='clamp'&&matchMedia('(prefers-reduced-motion: reduce)').matches?'rest':stage;
  const status=this.#root.querySelector('[role=status]');
  if(!r){status.textContent='Enter non-negative decimal values (up to 3 decimal places).';return}
  const x=Math.max(-104,Math.min(112,r.deviation/Math.max(r.tolerance,1)*32));
  svg.querySelector('.jaw').style.transform='translateX('+x+'px)';
  svg.querySelector('#marker').setAttribute('cx',String(256+x));
  svg.querySelector('#blank').setAttribute('d','M103 151h'+(188+x)+'v28H103Z');
  const fmt=n=>(n/1000).toFixed(3);
  status.textContent=(stage==='clamp'?'Recorded. ':'')+(r.within?'Within band. ':'Outside band. ')+'Deviation '+fmt(r.deviation)+' mm; allowed '+fmt(r.nominal-r.tolerance)+' to '+fmt(r.nominal+r.tolerance)+' mm.';
 }
}
if(!customElements.get('caliper-comparator'))customElements.define('caliper-comparator',CaliperComparator);
