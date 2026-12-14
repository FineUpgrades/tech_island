/**
 * security.js
 * Powers the Security System page:
 * 1. Top visual state tabs (Armed, Perimeter, Breach, Local)
 * 2. Interactive Home Security Alarm simulator (`#alarm-house`)
 * 3. Special Solution lead-capture modal (`#ti-lead-modal`)
 */

/* ============================================================================
 * SECTION 1: Visual State Tab Switcher
 * - Maps the 4 `.tabs button` elements to `.visual[data-state]`, scene/panel
 *   titles & descriptions, and `.device span` active/standby badges.
 * ============================================================================ */
const details=["Armed", "Perimeter warning", "Access alarm", "Offline local alarm"];const names=["Armed", "Perimeter", "Breach", "Local"];const b=[...document.querySelectorAll(".tabs button")],st=[...document.querySelectorAll(".device span")];b.forEach((x,i)=>x.onclick=()=>{b.forEach((q,j)=>q.classList.toggle("active",i===j));document.querySelector(".visual").dataset.state=String(i);document.querySelector(".visual").dataset.state=String(i);document.getElementById("sceneTitle").textContent=names[i];document.getElementById("panelTitle").textContent=names[i];document.getElementById("sceneText").textContent=details[i];document.getElementById("panelText").textContent=details[i];st.forEach((q,j)=>q.textContent=j<=i+1?"ACTIVE":"STANDBY")});





(()=>{
/* ============================================================================
 * SECTION 2: Interactive Home Alarm & Intrusion Simulator (`#alarm-house`)
 * ============================================================================ */
const $=id=>document.getElementById(id);
const house=$('alarm-house');if(!house)return;
// Simulator state: armed status, door/window open flags, active alarm flag, and last event label
let armed=false,door=false,windowOpen=false,alarm=false,lastEvent='';
// Formats the current date/time in Philippine locale for event timestamps
const stamp=()=>new Date().toLocaleString('en-PH',{year:'numeric',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true});
// Syncs house visual classes, sensor/siren/camera readouts, and button active states
function render(){
 house.classList.toggle('door-open',door);
 house.classList.toggle('window-open',windowOpen);
 house.classList.toggle('alert',alarm);
 $('s61-arm').textContent=armed?'ARMED':'DISARMED';
 $('s61-ds').textContent=door?'OPEN':'CLOSED';
 $('s61-ws').textContent=windowOpen?'OPEN':'CLOSED';
 $('s61-siren').textContent=alarm?'ON · ALARM':'OFF';
 $('s61-app').textContent=alarm?'NOTIFICATION RECEIVED':'NO ALERT';
 $('s61-camera').textContent=alarm?'SNAPSHOT CAPTURED':'STANDBY';
 $('s61-title').textContent=alarm?'INTRUSION ALERT':armed?'Alarm armed · monitoring':'Disarmed · normal access';
 $('s61-caption').textContent=alarm?lastEvent+' — local alarm and exterior warning light ON':armed?'Open the door or window to test the armed alarm.':'Door and window may open without an alarm.';
 for(const id of ['s61-midnight','s61-manual']) $(id).classList.toggle('active',armed);
}
// Disarms the alarm and clears any active alert
function disarm(){armed=false;alarm=false;$('s61-message').textContent='Alarm disarmed. No intrusion event.';$('s61-time').textContent='';render()}
// Arms the system from a given source; immediately triggers if a door/window is already open
function arm(source){armed=true;alarm=false;$('s61-message').textContent=source+' — monitoring doors and windows.';$('s61-time').textContent='';
 if(door||windowOpen)trigger(door?'Door':'Window');else render();}
// Triggers an intrusion alert with timestamp if the system is armed
function trigger(kind){if(!armed)return;alarm=true;lastEvent=kind+' opened';$('s61-message').textContent=kind.toUpperCase()+' OPENED WHILE ARMED — snapshot captured; simulated LifeSmart notification sent.';$('s61-time').textContent='Event timestamp: '+stamp();render()}
// Toggles Door or Window open/closed and triggers an alert if opened while armed
function toggleEntry(kind){if(kind==='Door'){door=!door;if(door)trigger('Door')}else{windowOpen=!windowOpen;if(windowOpen)trigger('Window')}render();}
// Button listeners for arming/disarming and toggling door/window sensors
$('s61-midnight').addEventListener('click',()=>arm('12:00 AM automatic arming'));
$('s61-manual').addEventListener('click',()=>armed?disarm():arm('LifeSmart App / Voice / Keyfob'));
$('s61-door').addEventListener('click',()=>toggleEntry('Door'));
$('s61-window').addEventListener('click',()=>toggleEntry('Window'));
// Make the SVG door and window elements keyboard-accessible interactive toggles
for(const [id,kind] of [['door-leaf','Door'],['window-leaf','Window']]){const el=$(id);if(el){el.style.cursor='pointer';el.setAttribute('role','button');el.setAttribute('tabindex','0');el.setAttribute('aria-label','Toggle '+kind.toLowerCase()+' state');el.addEventListener('click',()=>toggleEntry(kind));el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggleEntry(kind);}});}}
render();
})();

(()=>{
/* ============================================================================
 * SECTION 3: Special Solution Lead Inquiry Modal (`#ti-lead-modal`)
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
