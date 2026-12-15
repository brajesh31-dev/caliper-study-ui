const gcd=(a,b)=>b?gcd(b,a%b):a;
export function convert(text,unit){
 const m=/^(\d{1,6})(?:\.(\d{1,6}))?$/.exec(String(text));if(!m||!['mm','in'].includes(unit))return null;
 let denominator=10**(m[2]?.length??0),numerator=Number(m[1])*denominator+Number(m[2]??0);
 if(unit==='mm'){numerator*=5;denominator*=127}else{numerator*=127;denominator*=5}
 const divisor=gcd(numerator,denominator);
 return {numerator:numerator/divisor,denominator:denominator/divisor,target:unit==='mm'?'in':'mm',rounded:(numerator/denominator).toFixed(4)};
}
export class CaliperConversion extends HTMLElement{
 #root;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});
  this.#root.innerHTML=`<style>
  :host{display:block;background:#1c3b51;color:#f0e9d8;padding:clamp(1rem,3vw,1.7rem);font:15px/1.45 system-ui;color-scheme:dark}*{box-sizing:border-box}
  h2{font:normal clamp(1.85rem,5vw,2.75rem)/1 Georgia,serif;margin:.4rem 0}small{font:700 .75rem ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}p{margin:.6rem 0}
  label{display:grid;gap:.2rem}input,select{font:inherit;min-height:44px;color:#f8f0db;border:1px solid #7797ad;background:#132a3c;border-radius:3px;padding:.35rem .6rem;width:100%;min-width:0}input[aria-invalid=true]{border:2px solid #ffb09a} :focus-visible{outline:3px solid #ffd1a3;outline-offset:3px}
  .row{display:grid;grid-template-columns:1fr 1fr;gap:.6rem}svg{display:block;height:123px;width:100%;margin:.8rem 0;background:#112d42;border:1px solid #51778b} .carriage{transition:transform .3s cubic-bezier(.2,.6,.4,1);transform:translateX(var(--slide,0px))}.flip{transition:transform .3s;transform-box:fill-box;transform-origin:center} svg[data-unit=in] .flip{transform:translateY(25px)}@media(prefers-reduced-motion:reduce){.flip,.carriage{transition:none}}
  </style><section aria-label="Unit conversion"><small>02 · Translate / compare</small><h2>Dual scale</h2><p>Convert metric and inch dimensions using exactly 25.4 mm per inch. Exact fractions and convenience rounding stay separate.</p><div class="row"><label>Input dimension<input id="amount" type="text" inputmode="decimal" value="25.4"></label><label>Input unit<select id="unit"><option value="mm">Millimeters</option><option value="in">Inches</option></select></label></div>
  <svg viewBox="0 0 320 125" aria-hidden="true"><defs><linearGradient id="plate" x2="0" y2="1"><stop stop-color="#b7c4b8"/><stop offset=".12" stop-color="#617976"/><stop offset=".64" stop-color="#2b4248"/><stop offset="1" stop-color="#7f9083"/></linearGradient><linearGradient id="ruler" x2="0" y2="1"><stop stop-color="#e7c990"/><stop offset=".21" stop-color="#9c784a"/><stop offset=".6" stop-color="#cfb078"/><stop offset="1" stop-color="#6e5036"/></linearGradient><pattern id="etch" width="8" height="5" patternUnits="userSpaceOnUse"><path d="M0 1h7m-6 2h4" stroke="#ffe5b2" opacity=".17" stroke-width=".45"/></pattern></defs>
  <rect x="21" y="15" width="278" height="96" rx="14" fill="#0a1921" transform="translate(0 4)"/><rect x="21" y="15" width="278" height="96" rx="14" fill="url(#plate)" stroke="#a7b2a6"/>
  <rect x="34" y="26" width="252" height="71" rx="8" fill="#10272f" stroke="#3d5554"/>
  <g class="dual-rails"><path d="M49 39h222v18H49Z" fill="url(#ruler)" stroke="#f2d69f"/><path d="M49 64h222v19H49Z" fill="url(#plate)" stroke="#95ab9c"/><path d="M50 40h220v16H50ZM50 65h220v17H50Z" fill="url(#etch)"/>
  <path d="M54 42v12m11-12v7m11-7v7m11-7v7m11-7v12m11-12v7m11-7v7m11-7v7m11-7v12m11-12v7m11-7v7m11-7v7m11-7v12m11-12v7m11-7v7m11-7v7m11-7v12m11-12v7m11-7v7m11-7v7M54 68v12m14-12v7m14-7v7m14-7v7m14-7v12m14-12v7m14-7v7m14-7v7m14-7v12m14-12v7m14-7v7m14-7v7m14-7v12m14-12v7m14-7v7m14-7v7" stroke="#313939"/>
  <g data-carriage class="carriage"><rect x="47" y="33" width="14" height="57" rx="3" fill="#132a34" opacity=".66" stroke="#eccd91"/><path d="M54 35v53" stroke="#f9d79d"/></g><path class="flip" d="M35 44h12l-6 8Z" fill="#f4d392"/></g>
  <text x="51" y="94" fill="#b1c4b9" font-family="monospace" font-size="6.5">FRACTIONAL SCALE</text><text x="262" y="94" text-anchor="end" fill="#b1c4b9" font-family="monospace" font-size="6.5">mm / in</text></svg>
  <p role="status"></p></section>`;
  this.#root.addEventListener('input',()=>this.#paint(true));this.#paint(false);
 }
 get value(){return convert(this.#root.getElementById('amount').value,this.#root.getElementById('unit').value)}
 #paint(emit){
  const result=this.value,amount=this.#root.getElementById('amount');
  amount.setAttribute('aria-invalid',String(!result));const svg=this.#root.querySelector('svg');
  svg.dataset.unit=this.#root.getElementById('unit').value;
  const converted=result?result.numerator/result.denominator:0;
  const fraction=converted-Math.floor(converted);
  svg.style.setProperty('--slide',(fraction*210)+'px');
  svg.querySelector('[data-carriage]').style.visibility=result?'visible':'hidden';
  this.#root.querySelector('[role=status]').textContent=result?'Exact: '+result.numerator+(result.denominator===1?'':'/'+result.denominator)+' '+result.target+' · Rounded (4 places): '+result.rounded+' '+result.target:'Enter a non-negative dimension with up to six whole and six fractional digits.';
  if(result&&emit)this.dispatchEvent(new CustomEvent('caliper-convert',{detail:result,bubbles:true,composed:true}));
 }
}
if(!customElements.get('caliper-conversion'))customElements.define('caliper-conversion',CaliperConversion);
