import {rpc} from './shared.js?v=310';
const el=(tag,txt)=>{const a=document.createElement(tag);if(txt!=null)a.textContent=txt;return a};
export function practicePanel(db,level,checkpoint,afterUnlock){
 const box=el('div');box.className='practice-unlock';
 const link=el('a','Arbeitsblatt öffnen / drucken ↗');link.href='../praxis/?level='+level+'&checkpoint='+checkpoint;link.target='_blank';link.rel='noopener';link.className='practice-sheet-link';
 const details=el('details');details.id='practicePassword';const summary=el('summary','🔑 Lehrkraft: Kontrollpunkt freigeben');details.append(summary);
 const form=el('form');const label=el('label','Lehrkräftepasswort');const input=el('input');input.type='password';input.autocomplete='off';input.required=true;input.maxLength=72;label.append(input);
 const button=el('button','Freigeben');button.type='submit';const status=el('p');status.setAttribute('role','status');form.append(label,button,status);details.append(form);
 let submitting=false;form.onsubmit=async e=>{e.preventDefault();if(submitting)return;submitting=true;button.disabled=true;const password=input.value;input.value='';status.textContent='Wird geprüft …';try{const r=await rpc(db,'iw_practice_unlock',{p_level:level,p_checkpoint:checkpoint,p_password:password});if(r.ok){status.textContent='✓ Freigegeben!';await afterUnlock()}else{status.textContent=r.message;input.focus()}}catch(e){status.textContent=e.message==='LEVEL_LOCKED'?'Dieses Level ist gesperrt.':'Freigabe nicht möglich. Bitte Lehrkraft fragen.'}finally{submitting=false;button.disabled=false}};
 box.append(link,details);return box;
}
export function practiceEntryOpen(){return !!document.querySelector('#practicePassword[open]')}
