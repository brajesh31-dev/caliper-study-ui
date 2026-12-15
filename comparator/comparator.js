// Convert validated decimal millimeters to integer thousandths without a float tolerance.
const milli=s=>{const m=/^(\d{1,4})(?:\.(\d{1,3}))?$/.exec(String(s));return m?Number(m[1])*1000+Number((m[2]??'').padEnd(3,'0')):null};
export function compare(nominal,actual,tolerance){
 const [n,a,t]=[nominal,actual,tolerance].map(milli);if([n,a,t].includes(null))return null;
 return {nominal:n,actual:a,tolerance:t,deviation:a-n,within:Math.abs(a-n)<=t};
}
const ticks=Array.from({length:43},(_,i)=>'M'+(60+i*9)+' 117v'+(i%5===0?16:7)).join(' ');
export class CaliperComparator extends HTMLElement{
 #root;#value=null;#pressure=null;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});
  this.#root.innerHTML=`<style>
  :host{display:block;background:#15334a;color:#f0e9d8;padding:clamp(1rem,3vw,1.75rem);font:15px/1.45 system-ui;color-scheme:dark}*{box-sizing:border-box}
  h2{font:normal clamp(1.85rem,5vw,3rem)/1 Georgia,serif;margin:.4rem 0}small,legend{font:700 .75rem ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}p{margin:.65rem 0}
  fieldset{padding:0;margin:0;border:0;display:grid;gap:.65rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,8rem),1fr))}legend{margin-bottom:.55rem}label{display:grid;gap:.25rem}input,button{font:inherit;min-height:44px;color:#f8f0db;border:1px solid #7797ad;background:#132a3c;border-radius:3px;padding:.4rem .65rem}button{background:#e0bc7b;color:#231b10;cursor:pointer;margin:.4rem 0}button:disabled{opacity:.55;cursor:default}input{width:100%;min-width:0}input[aria-invalid=true]{border:2px solid #ffb09a}:focus-visible{outline:3px solid #ffd1a3;outline-offset:3px}
  .bed{position:relative;isolation:isolate;max-width:740px;margin:0 auto .9rem;background:#142733;border:1px solid #52616a;border-radius:13px;overflow:hidden;box-shadow:0 9px 20px #050e16a0,inset 0 1px #94a0a7}svg{width:100%;max-height:390px;display:block}.press{position:absolute;right:15%;bottom:14%;min-width:64px;width:19%;touch-action:none;min-height:44px;border-radius:9px;margin:0;padding:0 .3rem;background:repeating-linear-gradient(90deg,#0000 0 3px,#fbe1a929 3px 4px),linear-gradient(#775334,#342719 12%,#936a3d 42%,#392e21 76%,#201a14);border:1px solid #d9ae76;color:#ffebc9;font:700 clamp(.62rem,2vw,.77rem) ui-monospace,monospace;text-transform:uppercase;letter-spacing:.08em;box-shadow:inset 0 1px 1px #ffe3a796,0 5px 0 #1f1e1b,0 8px 11px #0009;transform:translateY(calc(var(--pressure,0)*4px))}.press:hover{filter:brightness(1.16)}.lamp{fill:#4f806c;stroke:#92a89b;opacity:.75}.bed[data-result=pass] .lamp{fill:#9fe1ad;filter:drop-shadow(0 0 5px #a4f3a9);opacity:1}.bed[data-result=fail] .lamp{fill:#e8a072;filter:drop-shadow(0 0 5px #efad61);opacity:1}.bed[data-press=true] .lamp{fill:#edca85}.pressure{transform:translateX(calc(-17px * var(--pressure,0)));transition:transform 105ms cubic-bezier(.3,.12,.2,1)}svg[data-valid=false] .specimen{opacity:.13}
  .jaw{transition:transform .22s ease-out}.drive{animation-duration:660ms;animation-fill-mode:both}[data-stage=clamp] .drive{animation-name:seat}
  @keyframes seat{0%{transform:translateX(0)}20%{transform:translateX(13px)}57%{transform:translateX(-7px)}74%{transform:translateX(2px)}100%{transform:translateX(0)}}
  @media(prefers-reduced-motion:reduce){.jaw,.drive,.pressure,.press{animation:none!important;transition:none!important}.pressure,.press{transform:none}}
  </style><section aria-label="Tolerance band comparator"><small>01 · Set / compare</small><h2>Jaw study</h2><p>Compare the measured part with its nominal dimension. The upper and lower limits count as in band.</p>
  <div class="bed">
  <svg viewBox="0 0 500 242" aria-hidden="true" data-stage="rest">
   <defs>
    <pattern id="grain" width="21" height="13" patternUnits="userSpaceOnUse"><path d="M1 1h5m3 3h11m-16 3h12m-11 3h5m4 2h6" stroke="#f3ddaa" stroke-opacity=".19" stroke-width=".35"/><path d="M2 5h7m1 4h9" stroke="#03070b" stroke-opacity=".5" stroke-width=".45"/></pattern>
    <linearGradient id="chassis" x2="0" y2="1"><stop stop-color="#8399a4"/><stop offset=".08" stop-color="#405561"/><stop offset=".62" stop-color="#1c303d"/><stop offset=".94" stop-color="#2d414d"/><stop offset="1" stop-color="#0a151e"/></linearGradient>
    <linearGradient id="brass" x2="0" y2="1"><stop stop-color="#fcdd99"/><stop offset=".09" stop-color="#c6995e"/><stop offset=".21" stop-color="#9b6635"/><stop offset=".37" stop-color="#ddba7d"/><stop offset=".73" stop-color="#9e6e3c"/><stop offset=".92" stop-color="#543623"/><stop offset="1" stop-color="#cca064"/></linearGradient>
    <linearGradient id="steel" x2="0" y2="1"><stop stop-color="#d6e6e6"/><stop offset=".16" stop-color="#526e79"/><stop offset=".51" stop-color="#b7cdcd"/><stop offset=".92" stop-color="#5e7b85"/><stop offset="1" stop-color="#344d58"/></linearGradient>
    <linearGradient id="enamel" x2="0" y2="1"><stop stop-color="#c4d9d8"/><stop offset=".23" stop-color="#7697a4"/><stop offset=".72" stop-color="#385a6b"/><stop offset="1" stop-color="#87a6aa"/></linearGradient>
    <radialGradient id="well"><stop stop-color="#2b3d46"/><stop offset="1" stop-color="#111e27"/></radialGradient>
    <pattern id="knurl" width="5" height="4" patternUnits="userSpaceOnUse"><path d="M-2 0l6 4m-1-4 6 4m-6-4-6 4m11-4-6 4" stroke="#5c3e22" stroke-opacity=".67" stroke-width=".65"/></pattern>
   </defs>
   <rect width="500" height="242" fill="#111e27"/>
   <rect x="11" y="11" width="478" height="219" rx="17" fill="#0b1721" stroke="#080f16" stroke-width="4"/>
   <rect x="13" y="9" width="474" height="218" rx="15" fill="url(#chassis)" stroke="#96a9af"/>
   <rect x="17" y="14" width="466" height="207" rx="12" fill="url(#grain)" opacity=".48"/>
   <rect x="32" y="36" width="436" height="163" rx="10" fill="#0b1820" stroke="#90a2a6" stroke-opacity=".68"/>
   <rect x="36" y="39" width="428" height="155" rx="8" fill="url(#well)" stroke="#0a1520" stroke-width="3"/>
   <path d="M45 45H455m-410 143H455" stroke="#9eafb0" opacity=".25"/>
   <g fill="url(#steel)" stroke="#0c171b"><circle cx="24" cy="23" r="5"/><circle cx="476" cy="23" r="5"/><circle cx="24" cy="213" r="5"/><circle cx="476" cy="213" r="5"/><path d="m21 24 6-2m446 2 6-2m-458 192 6-2m446 2 6-2" stroke="#333e43"/></g>
   <text x="49" y="58" fill="#b9afb0" font-family="monospace" font-size="9" letter-spacing="2">VERNIER / 01</text>
   <text x="448" y="59" fill="#b9afb0" text-anchor="end" font-family="monospace" font-size="7" letter-spacing="1">DRAFTING BENCH</text>
   <rect x="397" y="194" width="50" height="19" rx="7" fill="#07131a" stroke="#6e817e"/>
   <circle class="lamp" cx="431" cy="203" r="4"/><circle cx="430" cy="202" r="1" fill="#fff" opacity=".8"/>
   <text x="404" y="205" fill="#a6b8b1" font-family="monospace" font-size="5.5">SET</text>
   <path d="M36 92h428v51H36Z" fill="#071018" opacity=".72"/>
   <path d="M38 86h424v50H38Z" fill="url(#steel)" stroke="#899ea1"/>
   <path d="M38 87h424v48H38Z" fill="url(#grain)" opacity=".72"/>
   <path d="M42 91h416m-416 39h416" fill="none" stroke="#edf0da" opacity=".6"/>
   <path d="${ticks}" fill="none" stroke="#293e45" stroke-width=".9"/>
   <text x="368" y="106" fill="#283f49" font-family="monospace" font-size="8" letter-spacing="1">mm · 0.001</text>
   <path d="M49 74h58v115H80v-28H49Z" fill="#081217" opacity=".75" transform="translate(3 3)"/>
   <path d="M49 74h58v113H80v-27H49Z" fill="url(#brass)" stroke="#f2cca0"/>
   <path d="M49 74h58v113H80v-27H49Z" fill="url(#grain)"/>
   <path d="M53 79h48v101H84" fill="none" stroke="#e9bd83" opacity=".7"/>
   <path d="M57 87h38v37H57Z" fill="#947040" stroke="#523923"/>
   <path d="M60 89h32v31H60Z" fill="url(#knurl)" opacity=".8"/>
   <g class="specimen"><path id="blank" d="M103 151h206v28H103Z" fill="url(#enamel)" stroke="#b0cecc"/><path d="M134 207h244" stroke="#a0b8be" stroke-dasharray="2 5"/><path id="band" fill="#79c2a8" opacity=".57" d="M223 202h66v10h-66Z"/><circle id="marker" cx="267" cy="207" r="4.5" fill="#efca90" stroke="#423325"/></g>
   <g class="jaw"><g class="pressure"><g class="drive">
    <path d="M283 73h71l7 8v69l-36 8v29h-42Z" fill="#03090e" transform="translate(4 4)" opacity=".85"/>
    <path d="M283 71h71l7 8v71l-36 8v28h-42Z" fill="url(#brass)" stroke="#efc991"/>
    <path d="M283 71h71l7 8v71l-36 8v28h-42Z" fill="url(#grain)" opacity=".87"/>
    <path d="M287 78h65l5 5v63l-36 8v27h-32Z" fill="none" stroke="#f7d091" opacity=".65"/>
    <rect x="292" y="82" width="58" height="42" rx="4" fill="#563a24" stroke="#5e4729" stroke-width="1.5"/><rect x="296" y="85" width="50" height="36" rx="2" fill="url(#knurl)" stroke="#deaf73"/>
    <path d="M302 93h37m-37 16h24" stroke="#ffe5a9" opacity=".75"/>
    <path d="M291 149h31m-31 30h28" stroke="#513724" opacity=".8"/>
   </g></g></g>

  </svg><button class="press" aria-label="Clamp and record result" title="Press or hold, then release">Clamp</button></div>  <fieldset><legend>Dimensions in millimeters · up to 3 decimals</legend><label>Nominal<input id="n" type="text" inputmode="decimal" value="24.000"></label><label>Actual<input id="a" type="text" inputmode="decimal" value="24.025"></label><label>Tolerance (±)<input id="t" type="text" inputmode="decimal" value="0.050"></label></fieldset><p role="status"></p></section>`;
  this.#root.addEventListener('input',()=>this.#paint('preview'));
  const press=this.#root.querySelector('.press'),bed=this.#root.querySelector('.bed');
  const set=(amount)=>{bed.style.setProperty('--pressure',String(amount));bed.dataset.press=String(amount>0)};
  const record=()=>{const result=this.#measure();if(!result)return;this.#value=result;bed.dataset.result=result.within?'pass':'fail';this.#paint('clamp');this.dispatchEvent(new CustomEvent('caliper-clamp',{detail:this.value,bubbles:true,composed:true}))};
  press.addEventListener('pointerdown',e=>{if(e.button!==0||press.disabled)return;this.#pressure={id:e.pointerId,start:e.clientY};press.setPointerCapture(e.pointerId);set(.48)});
  press.addEventListener('pointermove',e=>{if(this.#pressure?.id===e.pointerId)set(Math.min(1,Math.max(.48,.48+(e.clientY-this.#pressure.start)/35)))});
  const clear=e=>{if(this.#pressure?.id!==e.pointerId)return;this.#pressure=null;set(0)};
  for(const type of ['pointerup','pointercancel','lostpointercapture'])press.addEventListener(type,clear);
  press.addEventListener('keydown',e=>{if(!e.repeat&&(e.key===' '||e.key==='Enter'))set(.65)});
  press.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')set(0)});
  press.addEventListener('blur',()=>{this.#pressure=null;set(0)});
  press.addEventListener('click',record);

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
  svg.querySelector('#blank').setAttribute('d','M107 154h'+(176+x)+'v24H107Z');
  const fmt=n=>(n/1000).toFixed(3);
  status.textContent=(stage==='clamp'?'Recorded. ':'')+(r.within?'Within band. ':'Outside band. ')+'Deviation '+fmt(r.deviation)+' mm; allowed '+fmt(r.nominal-r.tolerance)+' to '+fmt(r.nominal+r.tolerance)+' mm.';
 }
}
if(!customElements.get('caliper-comparator'))customElements.define('caliper-comparator',CaliperComparator);
