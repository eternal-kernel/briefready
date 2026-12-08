'use strict';
const $=id=>document.getElementById(id), engine=window.BriefReady;
const request=$('request'), draft=$('draft');
let generated='',base=null;
function nextDraft(result){
 draft.value=generated=engine.format(result);$('summary').replaceChildren();
 for(const [n,label,style] of [[result.confirmed.length,'confirmed',''],[result.ambiguous.length+result.missing.length,'open','open'],[result.conflicts.length,'unresolved conflicts','conflict']]){
  if(!n&&style==='conflict')continue;
  const span=document.createElement('span');span.className='badge '+style;span.textContent=n+' '+label;$('summary').append(span);
 }
 $('empty').hidden=true;$('result').hidden=false;$('copy').hidden=false;$('copy-status').textContent='';
}
function canReplace(){
 return !generated||generated===draft.value||window.confirm('Regenerating the draft will replace your manual edits. Continue?');
}
function renderDecisions(){
 const box=$('decisions');box.replaceChildren();
 $('resolution').hidden=!base.conflicts.length;
 $('decision-status').textContent='';
 base.conflicts.forEach((c,i)=>{
  const item=document.createElement('div');item.className='decision';
  const label=document.createElement('label');label.htmlFor='decision-'+i;label.textContent=c.kind;
  const list=document.createElement('ul');list.className='quotes';
  for(const source of c.evidence){const li=document.createElement('li');li.textContent='“'+source+'”';list.append(li);}
  const select=document.createElement('select');select.id=label.htmlFor;
  for(const [value,caption] of [['','Leave unresolved'],...c.options.map(x=>[x,'Confirm '+x])]){
   const option=document.createElement('option');option.value=value;option.textContent=caption;select.append(option);
  }
  item.append(label,list,select);box.append(item);
 });
}
request.addEventListener('input',()=>{$('count').textContent=request.value.length.toLocaleString('en-US')+' / 8,000';request.removeAttribute('aria-invalid');$('input-status').textContent='';});
$('example').addEventListener('click',()=>{
 if(request.value.trim()&&request.value!==engine.sample&&!window.confirm('Replace the current request with the example?'))return;
 request.value=engine.sample;request.dispatchEvent(new Event('input'));request.focus();
});
$('review').addEventListener('submit',e=>{
 e.preventDefault();const result=engine.analyze(request.value);
 if(!result){$('input-status').textContent='Paste a project request before reviewing it.';request.setAttribute('aria-invalid','true');request.focus();return;}
 if(!canReplace())return;
 base=result;nextDraft(base);renderDecisions();if(base.conflicts.length)$('decision-0').focus();else draft.focus();
});
$('apply').addEventListener('click',()=>{
 if(!base||!canReplace())return;
 const picks=Object.fromEntries(base.conflicts.map((c,i)=>[i,$('decision-'+i).value]));
 const updated=engine.resolve(base,picks);nextDraft(updated);
 $('decision-status').textContent=updated.decisions.length?'Draft and checklist updated from your decisions.':'Draft restored with conflicts unresolved.';
});
$('copy').addEventListener('click',async()=>{
 if(!draft.value.trim()){$('copy-status').textContent='The draft is empty.';return;}
 try{await navigator.clipboard.writeText(draft.value);$('copy-status').textContent='Edited brief copied.';return;}catch{}
 draft.focus();draft.select();
 try{if(document.execCommand('copy')){$('copy-status').textContent='Edited brief copied.';return;}}catch{}
 $('copy-status').textContent='The draft is selected. Press Command+C or Ctrl+C to copy it.';
});
