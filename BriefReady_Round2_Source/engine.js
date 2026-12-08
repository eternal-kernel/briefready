(function(root){
'use strict';
const sample='Build a modern website quickly. It must have a homepage and a services page. A contact form would be nice if it fits the budget. We want to launch on 20 December, but the owner told me 27 December.';
const optional=/\b(?:if|unless|depending on|optional|perhaps|maybe|might|could|ideally|prefer|nice to have|would be nice|subject to|potentially|consider)\b/i;
const vague=/\b(?:modern|simple|intuitive|easy|fast|quickly|soon|asap|user[- ]friendly|scalable|affordable|seamless|professional|robust|clean|engaging|beautiful|responsive|secure|accessible|better|cheap|real[- ]?time|as soon as possible)\b/ig;
const month='January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec';
const date='\\b(?:\\d{4}-\\d{2}-\\d{2}|\\d{1,2}/\\d{1,2}(?:/\\d{2,4})?|\\d{1,2}(?:st|nd|rd|th)?\\s+(?:'+month+')|(?:'+month+')\\s+\\d{1,2}(?:st|nd|rd|th)?)\\b';
const money='(?:₹\\s*[\\d,]+(?:\\.\\d+)?(?:\\s*[kKmM]\\b)?|\\$\\s*[\\d,]+(?:\\.\\d+)?(?:\\s*[kKmM]\\b)?|\\b(?:INR|USD|EUR)\\s*[\\d,]+(?:\\.\\d+)?(?:\\s*[kKmM]\\b)?)';
const action=/^(?:(?:please|we should|we need to|we need|we require)\s+)?(?:build|create|design|make|add|implement|deliver|provide|include|ship|develop|support|set up|integrate|automate|write|publish|install|enable|accept|export|send|allow)\b/i;
const need=/\b(?:must|shall|required|need(?:s)? to|need(?:s)? (?:a|an|the)|require(?:s)?|has to|have to)\b/i;
const deliverable=/\b(?:website|web ?app|mobile app|page|homepage|portal|form|dashboard|report|prototype|design|API|endpoint|newsletter|app|flow|feature|integration|login|payment|export|screen|checklist|analysis|campaign|workflow|search|filter|calendar|template|docs|documentation|video|tool|survey|schedule|file|emails?|notifications?|signup|account|map|database|assistant|table|landing|CSV|PDF|spreadsheet|booking|invoice|data|images?|photos?|transcript)\w*\b/i;
const negative=/\b(?:no|without|exclude|not include|must not|should not|do not|don’t|don't|never)\b/i;
const uniq=xs=>[...new Set(xs)];
const hits=(s,p)=>[...s.matchAll(new RegExp(p,'ig'))].map(m=>m[0]);
const trim=s=>s.replace(/^[\s•*\-–—]+/,'').trim();
const sentence=s=>(s.match(/[^;\n]+?(?:[.!?](?=\s+[A-Z\-*•]|$)|(?=;|\n|$))/g)||[]).flatMap(t=>t.split(/\s*,?\s+(?:but|however|whereas)\s+/i)).map(trim).filter(Boolean);
const dateKey=s=>{s=s.toLowerCase().replace(/(\d)(st|nd|rd|th)\b/g,'$1');const m=s.match(/[a-z]+/);return m?m[0].slice(0,3)+'/'+Number(s.match(/\d+/)[0]):s.replace(/\s/g,'');};
function makeChecklist(q){
 if(negative.test(q))return [];
 const m=q.match(/^(.*?)\b(?:must|shall|has to|have to|need(?:s)? to)\s+(?:have|include|deliver|provide|support)\s+(.+)$/i);
 if(m&&!/\b(?:with|using|for|plus)\b/i.test(m[2])){
  const chunks=m[2].replace(/[.?!]+$/,'').split(/\s*(?:,\s*(?:and\s+)?|\s+and\s+)\s*/i).map(s=>s.replace(/^(?:a|an|the)\s+/i,'').trim()).filter(Boolean);
  if(chunks.length>1&&chunks.every(x=>x.length<55&&deliverable.test(x)))return chunks.map(x=>x[0].toUpperCase()+x.slice(1));
 }
 return [q];
}
function analyze(input){
 const original=String(input??'');if(!original.trim())return null;
 const groups=sentence(original),confirmed=[],ambiguous=[],missing=[],checklist=[],questions=[],conflicts=[];
 const launch=/\b(?:launch|go live|release|delivery|deliver by|ship|deadline|due|finish by|live by)\b/i;
 const milestone=/\b(?:kickoff|start date|prototype by|review by|draft by|beta|milestone|feedback by|testing by)\b/i;
 const budget=/\b(?:budget|cost|spend|price|pricing|estimate|afford)\b/i;
 const targets=[],prices=[];
 groups.forEach((q,i)=>{
  if(!milestone.test(q)&&(launch.test(q)||i>0&&launch.test(groups[i-1])&&/\b(?:owner|client|stakeholder|instead|alternatively|told|says|said|or)\b/i.test(q)))targets.push(...hits(q,date).map(value=>({value,q})));
  if(budget.test(q))prices.push(...hits(q,money).map(value=>({value,q})));
 });
 const dates=[...new Map(targets.map(x=>[dateKey(x.value),x.value])).values()];
 const cash=[...new Map(prices.map(x=>[x.value.toLowerCase().replace(/[\s,]/g,''),x.value])).values()];
 function conflict(kind,items,values){conflicts.push({kind,evidence:uniq(items.map(x=>x.q)),options:values});questions.push('Which '+kind.toLowerCase()+' should we use: '+values.join(' or ')+'?');}
 if(dates.length>1)conflict('Delivery date',targets,dates);
 if(cash.length>1&&prices.every(x=>!/\b(?:between|range|tiers|monthly|per month|per user|down payment|from)\b/i.test(x.q)))conflict('Budget',prices,cash);
 for(const q of groups){
  if(conflicts.some(x=>x.evidence.includes(q)))continue;
  if(optional.test(q)||/\b(?:want to|thinking of|we hope|we'd like|would like|wish to)\b/i.test(q)&&!need.test(q)){
   ambiguous.push({evidence:q,reason:'Tentative or conditional scope.'});questions.push('Is this required for the first release, optional, or out of scope? “'+q+'”');continue;
  }
  const words=uniq([...q.matchAll(vague)].map(x=>x[0].toLowerCase()));let cleaned=q;
  if(words.length){
   ambiguous.push({evidence:q,reason:'Define '+words.map(w=>'“'+w+'”').join(', ')+'.'});
   questions.push('What measurable outcome would make this acceptable? “'+q+'”');
   cleaned=trim(q.replace(vague,'').replace(/\s{2,}/g,' ').replace(/\s+([.?!,])/g,'$1'));
  }
  if((need.test(q)||action.test(q))&&deliverable.test(cleaned)){
   confirmed.push({item:cleaned,evidence:q});checklist.push(...makeChecklist(cleaned));
  }else if(!words.length&&(launch.test(q)&&hits(q,date).length||budget.test(q)&&hits(q,money).length)&&!/\b(?:want|planned|target|estimate|proposed)\b/i.test(q)){
   confirmed.push({item:q,evidence:q});
  }else if(!words.length&&(deliverable.test(q)||launch.test(q)||budget.test(q))){
   ambiguous.push({evidence:q,reason:'Confirm whether this is a requirement or background.'});questions.push('Should this be treated as a requirement? “'+q+'”');
  }
 }
 const unset=(l,q)=>{missing.push(l);questions.push(q);};
 if(!/\b(?:audience|for (?:users|students|staff|patients|customers|merchants|managers|parents|visitors|teachers|employees))\b/i.test(original))unset('Primary audience','Who will use this and what should they be able to do?');
 if(!dates.length)unset('Delivery date or milestones','What date and milestones should we work toward?');
 if(!cash.length)unset('Approved budget or cost limit','What is the approved budget, and what can we cut if needed?');
 if(!/\b(?:will provide|will supply|provides? the|approves?|approval owner|content owner)\b/i.test(original))unset('Content/input owner and final approver','Who provides the content and who gives final approval?');
 if(!/\b(?:acceptance criteria|sign[- ]?off criteria|pass when|must pass|success is|done when|accept when)\b/i.test(original))unset('Acceptance criteria','What checks will you use to accept the finished work?');
 return {original,confirmed,ambiguous,missing,checklist:uniq(checklist),questions:uniq(questions),conflicts};
}
function resolve(base,picks={}){
 const m={...base,confirmed:[...base.confirmed],checklist:[...base.checklist],questions:[...base.questions],decisions:[]};
 m.conflicts=base.conflicts.filter((c,i)=>{
  const value=picks[i];
  if(!value||!c.options.includes(value))return true;
  const label=c.kind+': '+value;
  m.decisions.push({label,evidence:c.evidence});
  m.confirmed.push({item:label+' (client-confirmed)',evidence:c.evidence.join(' / ')});
  const action=c.kind==='Delivery date'?'Plan delivery for ':c.kind==='Budget'?'Keep scope within ':'Use ';
  m.checklist.push(action+value+' (client-confirmed)');
  m.questions=m.questions.filter(q=>q!=='Which '+c.kind.toLowerCase()+' should we use: '+c.options.join(' or ')+'?');
  return false;
 });
 return m;
}
function format(m){
 const lines=['PROJECT BRIEF','','ORIGINAL REQUEST',...m.original.split(/\r\n|\n|\r/).map(s=>'> '+s),'','CONFIRMED REQUIREMENTS'];
 lines.push(...(m.confirmed.length?m.confirmed.map(x=>'• '+x.item+'\n  Source: “'+x.evidence+'”'):['• No clear requirements detected.']));
 lines.push('','UNCLEAR WORDING & CONFLICTS',...(m.conflicts.length||m.ambiguous.length?[...m.conflicts.map(x=>'• '+x.kind+' conflict: '+x.options.join(' vs ')+'\n  Sources: '+x.evidence.map(q=>'“'+q+'”').join(' / ')),...m.ambiguous.map(x=>'• “'+x.evidence+'” '+x.reason)]:['• None detected.']));
 if(m.decisions?.length)lines.push('','CLIENT DECISIONS',...m.decisions.map(x=>'• '+x.label+' (client-confirmed)'));
 lines.push('','MISSING DECISIONS',...(m.missing.length?m.missing.map(x=>'• '+x):['• None detected.']));
 lines.push('','DELIVERABLES CHECKLIST',...(m.checklist.length?m.checklist.map(x=>'[ ] '+x):['[ ] Confirm the initial deliverables with the client.']));
 lines.push('','QUESTIONS FOR THE CLIENT',...(m.questions.length?m.questions.map((q,i)=>(i+1)+'. '+q):['• No follow-up questions suggested.']));
 return lines.join('\n');
}
const api={sample,analyze,resolve,format};
if(typeof module==='object'&&module.exports)module.exports=api;else root.BriefReady=api;
})(typeof globalThis!=='undefined'?globalThis:this);
