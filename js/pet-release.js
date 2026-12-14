/**
 * pet-release.js
 * Powers the Emergency Pet Release interactive scene (Fire / Burglar demo) and
 * the "I Want This Solution" lead-capture modal on the Pet Release page.
 */

/* ============================================================================
 * SECTION 1: Interactive Pet Release Scene (`#dog-scene`)
 * - State variable `mode`: "normal", "fire", or "burglar".
 * - `data`: lookup object mapping each mode to 7 UI text strings for:
 *   `#dog-title`, `#dog-sub`, `#dog-smoke-status`, `#dog-alarm-status`,
 *   `#dog-door-status`, `#dog-status`, and `#dog-description`.
 * - `render()`: updates `scene.dataset.mode`, populates all 7 text elements,
 *   and syncs `.active` class + `aria-pressed` on `#dog-fire` and `#dog-burglar-btn`.
 * - Event listeners: clicking `#dog-fire` or `#dog-burglar-btn` toggles that mode
 *   (or returns to "normal" if already active) and re-renders.
 * ============================================================================ */
(()=>{const $=id=>document.getElementById(id),scene=$("dog-scene");if(!scene)return;let mode="normal";const data={normal:["Kennel secured","Choose Fire or Burglar to see the response.","CLEAR","ARMED","CLOSED","RESTING","The dog is resting safely inside the kennel. Select an emergency to see what happens."],fire:["Fire detected — dog escapes safely","The smart kennel opens; the dog runs happily to safety.","DETECTED","FIRE ALERT","OPEN","SAFE EXIT","Smoke detection triggers the emergency response. The kennel gate swings open, then the dog moves from behind the cage bars into a secure escape area."],burglar:["Burglar detected — dog on alert","The dog faces the intruder and barks a warning.","CLEAR","INTRUSION ALERT","OPEN","ALERT / BARKING","The alarm detects an intruder. The kennel gate opens, then the dog leaves the enclosure and takes an alert stance and barks toward the intruder, without physical contact."]};function render(){const d=data[mode];scene.dataset.mode=mode;["dog-title","dog-sub","dog-smoke-status","dog-alarm-status","dog-door-status","dog-status","dog-description"].forEach((id,i)=>$(id).textContent=d[i]);$("dog-fire").classList.toggle("active",mode==="fire");$("dog-burglar-btn").classList.toggle("active",mode==="burglar");$("dog-fire").setAttribute("aria-pressed",String(mode==="fire"));$("dog-burglar-btn").setAttribute("aria-pressed",String(mode==="burglar"));} $("dog-fire").addEventListener("click",()=>{mode=mode==="fire"?"normal":"fire";render()});$("dog-burglar-btn").addEventListener("click",()=>{mode=mode==="burglar"?"normal":"burglar";render()});render()})();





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
