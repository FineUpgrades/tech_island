/**
 * sprinklers.js
 * Controls the interactive Smart Sprinklers / Golf Course Irrigation simulator
 * and the "I Want This Solution" lead-capture modal on the Sprinklers page.
 */

/* ============================================================================
 * SECTION 1: Interactive Sprinkler Irrigation Simulator (`#course`)
 * - DOM collections: `jets` (`.sprinkler-head` elements) and `zones` (zone
 *   checkboxes inside `.spr65-zones`).
 * - State variables: `mode` ('idle', 'auto', 'manual', 'done'), `elapsed` (ms),
 *   `started` (timestamp), `timer` (interval ID), and `length` (6000 ms cycle).
 * - `halt()`: clears any active `setInterval` timer.
 * - `draw()`: updates active sprinkler jets for checked zones, simulated clock
 *   (`12:00 PM` to `1:00 PM`), progress bar, pump/valve/mode readouts, LED fill,
 *   and explanatory captions.
 * - `start()`: resets elapsed time and runs a 70ms interval until `length` ms
 *   elapses, then switches `mode` to 'done'.
 * - Event listeners: `#spr-auto` & `#spr-replay` start auto mode; `#spr-run`
 *   turns on manual mode; `#spr-stop` resets to idle; zone checkboxes call
 *   `draw()`; `visibilitychange` pauses auto mode if the tab is hidden.
 * ============================================================================ */
(()=>{const $=id=>document.getElementById(id);if(!$('course'))return;const jets=[...document.querySelectorAll('.sprinkler-head')],zones=[...document.querySelectorAll('.spr65-zones input')];let mode='idle',elapsed=0,started=0,timer=null;const length=6000;function halt(){if(timer!==null){clearInterval(timer);timer=null}}function draw(){const selected=new Set(zones.filter(z=>z.checked).map(z=>z.dataset.zone)),active=mode==='auto'||mode==='manual',count=active?selected.size:0;jets.forEach(j=>j.classList.toggle('active',active&&selected.has(j.dataset.zone)));const progress=(mode==='auto'||mode==='done')?Math.min(1,elapsed/length):0,minute=Math.round(progress*60);$('spr-clock').textContent=(minute===60?'1:00':'12:'+String(minute).padStart(2,'0'))+' PM';$('spr-progress').style.width=(progress*100)+'%';$('spr-pump').textContent=count?'ON':'OFF';$('spr-mode').textContent=mode==='auto'?'AUTO RUNNING':mode==='manual'?'MANUAL ON':mode==='done'?'COMPLETE':'READY';$('spr-valve').textContent=count?'OPEN':'CLOSED';$('spr-coverage').textContent=count+' ACTIVE ZONES';$('spr-svg-state').textContent=count?'SPRINKLERS ON':'SPRINKLERS OFF';$('spr-led').setAttribute('fill',count?'#4ee79a':'#b3c0b7');$('spr-caption').textContent=mode==='done'?'1:00 PM — all sprinklers stopped automatically':count?'Watering '+count+' selected zones':'Golf course irrigation on standby';$('spr-explain').textContent=mode==='done'?'At 1:00 PM the irrigation system automatically shuts off.':mode==='auto'?'Water is spraying across the selected zones. Watch the clock advance to 1:00 PM.':mode==='manual'?'Manual irrigation is ON. Press Stop Sprinklers to shut it off.':'Press 12 Noon · Auto Start to simulate the scheduled irrigation cycle.';$('spr-auto').classList.toggle('active',mode==='auto');$('spr-run').classList.toggle('active',mode==='manual')}function start(){halt();mode='auto';elapsed=0;started=performance.now();timer=setInterval(()=>{elapsed=Math.min(length,performance.now()-started);if(elapsed>=length){halt();mode='done'}draw()},70);draw()}$('spr-auto').addEventListener('click',start);$('spr-replay').addEventListener('click',start);$('spr-run').addEventListener('click',()=>{halt();mode='manual';elapsed=0;draw()});$('spr-stop').addEventListener('click',()=>{halt();mode='idle';elapsed=0;draw()});zones.forEach(z=>z.addEventListener('change',draw));document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='auto'){halt();mode='idle';elapsed=0;draw()}});draw()})();





(()=>{
/* ============================================================================
 * SECTION 2: Special Solution Lead Inquiry Modal (`#ti-lead-modal`)
 * - Opens when `[data-ti-want]` is clicked and displays the current solution name.
 * - Handles closing via `.ti-close`, backdrop click, or Escape key, plus Tab
 *   focus trapping inside the modal.
 * - On `#ti-lead-form` submit, validates fields, formats an inquiry summary into
 *   `inquiry`, reveals `#ti-lead-copy`, and opens a `mailto:` draft.
 * - `#ti-lead-copy` copies the formatted inquiry text to the clipboard.
 * ============================================================================ */
const modal=document.getElementById('ti-lead-modal'),form=document.getElementById('ti-lead-form'),open=document.querySelector('[data-ti-want]');if(!modal||!form||!open)return;
const solution=document.body.dataset.tiSolution||document.title.split('|')[0].trim();document.getElementById('ti-lead-solution').textContent=solution;
const close=()=>{modal.hidden=true;open.focus()};open.addEventListener('click',()=>{modal.hidden=false;modal.querySelector('input').focus()});modal.querySelector('.ti-close').addEventListener('click',close);modal.addEventListener('click',e=>{if(e.target===modal)close()});document.addEventListener('keydown',e=>{if(modal.hidden)return;if(e.key==='Escape')close();if(e.key==='Tab'){const nodes=[...modal.querySelectorAll('button,input,textarea,select')].filter(n=>!n.hidden);if(e.shiftKey&&document.activeElement===nodes[0]){e.preventDefault();nodes.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===nodes.at(-1)){e.preventDefault();nodes[0].focus()}}});
let inquiry='';form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form);const clean=k=>String(d.get(k)||'').trim();inquiry=['TECHISLAND SPECIAL SOLUTION INQUIRY','Solution: '+solution,'Name: '+clean('fullName'),'Mobile: '+clean('phone'),'Email: '+clean('email'),'Location: '+clean('location'),'Project type: '+clean('projectType'),'Notes: '+clean('message')].join('\n');const subject='Techisland inquiry — '+solution;const uri='mailto:info@lifesmartph.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(inquiry);document.getElementById('ti-lead-copy').hidden=false;document.getElementById('ti-lead-feedback').textContent='Your email app should open a draft. Review it and press Send to contact Techisland.';window.location.href=uri;});
document.getElementById('ti-lead-copy').addEventListener('click',async()=>{if(!inquiry)return;try{await navigator.clipboard.writeText(inquiry);document.getElementById('ti-lead-feedback').textContent='Inquiry copied. Paste into an email to info@lifesmartph.com.'}catch{document.getElementById('ti-lead-feedback').textContent='Copy unavailable. Please use the prepared email draft.'}});
})();
