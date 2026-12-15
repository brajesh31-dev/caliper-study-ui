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
  .row{display:grid;grid-template-columns:1fr 1fr;gap:.6rem}svg{display:block;height:123px;width:100%;margin:.8rem 0;background:#112d42;border:1px solid #51778b} .flip{transition:transform .3s;transform-box:fill-box;transform-origin:center} svg[data-unit=in] .flip{transform:translateY(40px)}@media(prefers-reduced-motion:reduce){.flip{transition:none}}
  </style><section aria-label="Unit conversion"><small>02 · Translate / compare</small><h2>Dual scale</h2><p>Convert metric and inch dimensions using exactly 25.4 mm per inch. Exact fractions and convenience rounding stay separate.</p><div class="row"><label>Input dimension<input id="amount" type="text" inputmode="decimal" value="25.4"></label><label>Input unit<select id="unit"><option value="mm">Millimeters</option><option value="in">Inches</option></select></label></div>
  <svg viewBox="0 0 320 125" aria-hidden="true"><path fill="#36526a" d="M39 27h243v59H39Z"/><path d="M51 31v18m10-18v10m10-10v10m10-10v10m10-10v18m10-18v10m10-10v10m10-10v10m10-10v18m10-18v10m10-10v10m10-10v10m10-10v18m10-18v10m10-10v10m10-10v10m10-10v18m10-18v10m10-10v10m10-10v10m10-10v18m10-18v10" stroke="#d1dfde"/><path d="M51 64v15m13-15v8m13-8v8m13-8v8m13-8v15m13-15v8m13-8v8m13-8v8m13-8v15m13-15v8m13-8v8m13-8v8m13-8v15m13-15v8m13-8v8m13-8v8m13-8v15" stroke="#bccdcc"/><path class="flip" fill="#f0c982" d="M18 36h13l-6 9Z"/></svg>
  <p role="status"></p></section>`;
  this.#root.addEventListener('input',()=>this.#paint(true));this.#paint(false);
 }
 get value(){return convert(this.#root.getElementById('amount').value,this.#root.getElementById('unit').value)}
 #paint(emit){
  const result=this.value,amount=this.#root.getElementById('amount');
  amount.setAttribute('aria-invalid',String(!result));this.#root.querySelector('svg').dataset.unit=this.#root.getElementById('unit').value;
  this.#root.querySelector('[role=status]').textContent=result?'Exact: '+result.numerator+(result.denominator===1?'':'/'+result.denominator)+' '+result.target+' · Rounded (4 places): '+result.rounded+' '+result.target:'Enter a non-negative dimension with up to six whole and six fractional digits.';
  if(result&&emit)this.dispatchEvent(new CustomEvent('caliper-convert',{detail:result,bubbles:true,composed:true}));
 }
}
if(!customElements.get('caliper-conversion'))customElements.define('caliper-conversion',CaliperConversion);
