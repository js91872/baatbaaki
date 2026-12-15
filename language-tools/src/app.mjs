import {convert} from './engine.mjs';
import {tools} from './tools.mjs';
const root=document.querySelector('[data-tool]');
if(root){
 const get=id=>document.getElementById(id);
 const t=tools.find(x=>x.slug===root.dataset.tool),a=get('input'),b=get('output'),status=get('status'),instant=get('instant');
 const limit=100000;
 const sync=()=>{get('copy').disabled=get('download').disabled=!b.value;get('count').textContent=Array.from(a.value).length+' characters · '+(a.value.trim()?a.value.trim().split(/\s+/u).length:0)+' words';};
 let timer;
 const run=()=>{clearTimeout(timer);try{if(a.value.length>limit)throw new Error('Input exceeds the 100,000 code unit limit.');if(!a.value){b.value='';status.textContent='Enter text to convert.';}else{b.value=convert(t.slug,a.value);status.textContent='Conversion complete. Compare with your original before use.';}}catch(e){b.value='';status.textContent='Conversion failed: '+e.message;}sync();};
 const changed=()=>{clearTimeout(timer);b.value='';sync();status.textContent='Input changed. Convert to update the result.';if(instant.checked)timer=setTimeout(run,180);};
 a.addEventListener('input',changed);instant.addEventListener('change',()=>{if(instant.checked)run();else clearTimeout(timer)});
 get('convert').onclick=run;
 get('sample').onclick=()=>{a.value=t.sample;run()};
 get('clear').onclick=()=>{clearTimeout(timer);a.value=b.value='';sync();status.textContent='Cleared.';a.focus()};
 get('paste').onclick=async()=>{try{const v=await navigator.clipboard.readText();if(v.length>limit)throw new Error('Clipboard text exceeds input limit.');a.value=v;changed();a.focus()}catch{status.textContent='Unable to paste automatically. Paste into the input field manually, within the input limit.';a.focus()}};
 get('copy').onclick=async()=>{if(!b.value)return;try{await navigator.clipboard.writeText(b.value);status.textContent='Copied.'}catch{b.select();status.textContent='Select and copy the result manually.'}};
 get('download').onclick=()=>{if(!b.value)return;const u=URL.createObjectURL(new Blob([b.value],{type:'text/plain;charset=utf-8'}));const l=document.createElement('a');l.href=u;l.download=t.slug+'.txt';l.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
 get('size').oninput=e=>{a.style.fontSize=b.style.fontSize=e.target.value+'px'};sync();
}
