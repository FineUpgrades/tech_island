/**
 * video-doorbell.js
 * Controls the interactive Video Doorbell & Pedestrian Gate simulator and
 * the "I Want This Solution" lead-capture modal on the Video Doorbell page.
 */

/* ============================================================================
 * SECTION 1: Interactive Video Doorbell Simulator
 * - Guards on `#db-view` so it only runs when the simulator is on the page.
 * - State variables:
 *   - `call`: current intercom state ("idle", "ring", or "talk")
 *   - `gate`: boolean tracking whether the pedestrian gate is open (true/false)
 * - `draw()`: updates CSS state classes (`ringing`, `talking`, `active`, `open`),
 *   enables/disables action buttons (`#db-ring`, `#db-answer`, `#db-open`,
 *   `#db-end`, `#db-close`), and refreshes status labels & captions.
 * - Click handlers:
 *   - `#db-ring`: transitions call to "ring"
 *   - `#db-answer`: answers a ringing call ("talk")
 *   - `#db-open`: opens the pedestrian gate during an active call
 *   - `#db-close`: closes the pedestrian gate
 *   - `#db-end`: ends the call and returns to "idle"
 * ============================================================================ */
(()=>{const $=id=>document.getElementById(id),view=$("db-view");if(!view)return;let call="idle",gate=false;function draw(){const ring=call==="ring",talk=call==="talk";view.classList.toggle("ringing",ring);view.classList.toggle("talking",talk);view.classList.toggle("active",ring||talk);view.classList.toggle("open",gate);$("db-ring").disabled=ring||talk;$("db-answer").disabled=!ring;$("db-open").disabled=!talk||gate;$("db-end").disabled=!(ring||talk);$("db-close").disabled=!gate;$("db-doorbell").textContent=ring?"RINGING":talk?"CALL ACTIVE":"READY";$("db-panel-state").textContent=ring?"RINGING":talk?"CONNECTED":"STANDBY";$("db-audio").textContent=talk?"TWO-WAY ENABLED":"OFF";$("db-gate").textContent=gate?"OPEN":"CLOSED";const message=ring?"Visitor pressed the doorbell. Nature 7 Pro rings and shows the visitor.":talk?(gate?"Two-way talk is active. The pedestrian gate is open so the visitor may enter.":"Two-way talk is active. The indoor user sees the visitor and can open the pedestrian gate."):"Ready — press the outdoor doorbell to begin.";$("db-caption").textContent=message;$("db-note").textContent=message;}$("db-ring").onclick=()=>{call="ring";draw()};$("db-answer").onclick=()=>{if(call==="ring"){call="talk";draw()}};$("db-open").onclick=()=>{if(call==="talk"){gate=true;draw()}};$("db-close").onclick=()=>{gate=false;draw()};$("db-end").onclick=()=>{call="idle";draw()};draw()})();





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
