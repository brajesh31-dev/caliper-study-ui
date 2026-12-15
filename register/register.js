export class CaliperRegister extends HTMLElement{
 #root;#entries=[];#last=null;#editing=null;#next=1;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});
  this.#root.innerHTML=`<style>
  :host{display:block;background:#243c50;color:#f1e7d2;padding:clamp(1rem,3vw,1.7rem);font:15px/1.45 system-ui;color-scheme:dark}*{box-sizing:border-box}
  h2{font:normal clamp(1.85rem,5vw,2.75rem)/1 Georgia,serif;margin:.4rem 0}small{font:700 .75rem ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}p{margin:.65rem 0}
  form,.actions{display:flex;flex-wrap:wrap;gap:.55rem}label{display:grid;flex:1 1 8rem;gap:.2rem}input,button{font:inherit;min-height:44px;color:#f8f0db;border:1px solid #7896a9;background:#132a3c;border-radius:3px;padding:.4rem .62rem}input{width:100%;min-width:0}button{cursor:pointer}button[type=submit]{background:#e4bc7a;color:#251e12}button:disabled{opacity:.55;cursor:default}:focus-visible{outline:3px solid #ffd1a3;outline-offset:3px}.actions{flex:1 1 100%}
  ul{list-style:none;padding:0;margin:.8rem 0}li{display:flex;gap:.5rem;align-items:center;flex-wrap:wrap;border-top:1px solid #66899d;padding:.45rem 0;animation:mark .28s ease}li span{flex:1;min-width:min(100%,11rem);overflow-wrap:anywhere}li b{font:700 .73rem ui-monospace,monospace;color:#edcb94}@keyframes mark{from{opacity:.5;transform:translateX(5px)}to{opacity:1;transform:none}}@media(prefers-reduced-motion:reduce){li{animation:none}}
  </style><section aria-label="Dimension register"><small>03 · Label / record</small><h2>Dimension register</h2><p>Give each dimension a stable bench number. Edit without renumbering, or undo the last saved change.</p>
  <form><label>Dimension name<input id="label" required maxlength="40" autocomplete="off"></label><label>Millimeters<input id="size" type="text" inputmode="decimal" required pattern="[0-9]{1,4}([.][0-9]{1,3})?"></label><div class="actions"><button type="submit">Add dimension</button><button id="cancel" type="button" hidden>Cancel edit</button><button id="undo" type="button" disabled>Undo last change</button></div></form>
  <ul aria-label="Saved dimensions"></ul><p role="status">No dimensions recorded.</p></section>`;
  const f=this.#root.querySelector('form'),name=this.#root.getElementById('label');
  name.oninput=()=>name.setCustomValidity('');
  f.onsubmit=e=>{
   e.preventDefault();const label=name.value.trim(),size=this.#root.getElementById('size').value;
   if(!label){name.setCustomValidity('Enter a nonblank dimension name.');name.reportValidity();return}
   if(this.#entries.some(row=>row.label.toLowerCase()===label.toLowerCase()&&row.id!==this.#editing)){name.setCustomValidity('This name is already in the register.');name.reportValidity();return}
   const editing=this.#editing;
   if(editing===null&&this.#entries.length>=50){this.#say('The register holds 50 entries. Remove one before adding.');return}
   this.#last=this.value;
   if(editing===null)this.#entries.push({id:this.#next++,label,size});
   else this.#entries=this.#entries.map(row=>row.id===editing?{id:editing,label,size}:row);
   this.#reset();this.#draw(editing===null?'Added '+label+'.':'Updated '+label+'.',editing===null?'add':'edit');
  };
  this.#root.getElementById('cancel').onclick=()=>this.#reset();
  f.onkeydown=e=>{if(e.key==='Escape'&&this.#editing!==null){e.preventDefault();this.#reset()}};
  this.#root.getElementById('undo').onclick=()=>{if(!this.#last)return;this.#entries=this.#last;this.#last=null;this.#reset();this.#draw('Undid the last saved change.','undo')};
 }
 get value(){return this.#entries.map(row=>({...row}))}
 #say(s){this.#root.querySelector('[role=status]').textContent=s}
 #reset(){this.#editing=null;const f=this.#root.querySelector('form');f.reset();this.#root.querySelector('button[type=submit]').textContent='Add dimension';this.#root.getElementById('cancel').hidden=true;const label=this.#root.getElementById('label');label.setCustomValidity('');label.focus()}
 #draw(status,action){
  const ul=this.#root.querySelector('ul');ul.replaceChildren();
  for(const row of this.#entries){
   const li=document.createElement('li'),index=document.createElement('b'),label=document.createElement('span');
   index.textContent='№'+String(row.id).padStart(2,'0');label.textContent=row.label+' · '+row.size+' mm';
   const edit=document.createElement('button'),remove=document.createElement('button');
   edit.textContent='Edit';edit.setAttribute('aria-label','Edit '+row.label);
   edit.onclick=()=>{this.#editing=row.id;const n=this.#root.getElementById('label');n.setCustomValidity('');n.value=row.label;this.#root.getElementById('size').value=row.size;this.#root.querySelector('button[type=submit]').textContent='Save edit';this.#root.getElementById('cancel').hidden=false;n.focus()};
   remove.textContent='Remove';remove.setAttribute('aria-label','Remove '+row.label);
   remove.onclick=()=>{this.#last=this.value;this.#entries=this.#entries.filter(r=>r.id!==row.id);this.#reset();this.#draw('Removed '+row.label+'.','remove')};
   li.append(index,label,edit,remove);ul.append(li);
  }
  this.#root.getElementById('undo').disabled=!this.#last;this.#say(status);
  this.dispatchEvent(new CustomEvent('caliper-register',{detail:{entries:this.value,action},bubbles:true,composed:true}));
 }
}
if(!customElements.get('caliper-register'))customElements.define('caliper-register',CaliperRegister);
