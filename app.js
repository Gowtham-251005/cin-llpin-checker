'use strict';

const STATE_CODES = {
  AN:'Andaman and Nicobar Islands', AP:'Andhra Pradesh', AR:'Arunachal Pradesh', AS:'Assam', BR:'Bihar', CH:'Chandigarh', CG:'Chhattisgarh', CT:'Chhattisgarh (legacy code)', DD:'Daman and Diu (legacy)', DN:'Dadra and Nagar Haveli (legacy)', DL:'Delhi', DC:'Delhi (RoC Delhi-II)', GA:'Goa', GJ:'Gujarat', HR:'Haryana', HP:'Himachal Pradesh', JK:'Jammu and Kashmir', JH:'Jharkhand', KA:'Karnataka', KL:'Kerala', LA:'Ladakh', LD:'Lakshadweep', MP:'Madhya Pradesh', MH:'Maharashtra', MR:'Maharashtra (RoC Mumbai-II)', ME:'Maharashtra (RoC Nagpur)', MN:'Manipur', ML:'Meghalaya', MZ:'Mizoram', NL:'Nagaland', OD:'Odisha', OR:'Odisha (legacy)', PB:'Punjab', PN:'Maharashtra (RoC Pune)', PY:'Puducherry', RJ:'Rajasthan', SK:'Sikkim', TN:'Tamil Nadu', TZ:'Tamil Nadu (RoC Coimbatore)', TS:'Telangana', TG:'Telangana (legacy code)', TR:'Tripura', UP:'Uttar Pradesh', UW:'Uttar Pradesh (RoC Uttar Pradesh-II)', UK:'Uttarakhand', UT:'Uttarakhand (alternate code)', UA:'Uttarakhand (legacy)', WB:'West Bengal', WR:'West Bengal (RoC Kolkata-II)'
};
const COMPANY_TYPES = {
  PLC:'Public limited company (Indian, non-government)', PTC:'Private limited company (Indian, non-government)', OPC:'One Person Company', GOI:'Union Government company', SGC:'State Government company', FLC:'Public limited company (foreign)', FTC:'Private limited company (foreign)', ULL:'Unlimited liability public company', ULT:'Unlimited liability private company', GAP:'Guarantee and association company (public)', GAT:'Guarantee and association company (private)', NPL:'Section 25 company (legacy code; commonly associated with Section 8)'
};
const input = document.getElementById('identifier-input');
const resultsSection = document.getElementById('results-section');
let lastResults = [];

document.getElementById('year').textContent = new Date().getFullYear();
input.addEventListener('input', () => document.getElementById('char-count').textContent = `${input.value.length.toLocaleString()} / 100,000`);
document.getElementById('sample-btn').addEventListener('click', () => { input.value = 'L17110MH1973PLC019786\nU74140TN2020PTC123456\nAAA-1234\nU7414TN2020PTC123456\nabc-1234'; input.dispatchEvent(new Event('input')); runCheck(); });
document.getElementById('clear-btn').addEventListener('click', () => { input.value=''; input.dispatchEvent(new Event('input')); lastResults=[]; resultsSection.hidden=true; input.focus(); });
document.getElementById('check-btn').addEventListener('click', runCheck);
document.getElementById('copy-btn').addEventListener('click', async () => { const text = resultsAsText(); try { await navigator.clipboard.writeText(text); flashButton('copy-btn','Copied ✓'); } catch { fallbackCopy(text); flashButton('copy-btn','Select and copy'); } });
document.getElementById('csv-btn').addEventListener('click', downloadCsv);

function runCheck(){
  const raw = input.value;
  if (!raw.trim()) { input.focus(); input.setCustomValidity('Paste at least one CIN or LLPIN to begin.'); input.reportValidity(); input.setCustomValidity(''); return; }
  const lines = raw.split(/\r?\n/).map((value,index)=>({value:value.trim(),line:index+1})).filter(x=>x.value);
  if (lines.length > 1000) { alert('Please check up to 1,000 identifiers at a time.'); return; }
  lastResults = lines.map(({value,line})=>decodeIdentifier(value,line));
  renderResults(lastResults);
  resultsSection.hidden=false;
  resultsSection.scrollIntoView({behavior:'smooth',block:'start'});
}
function decodeIdentifier(original,line){
  const value=original.toUpperCase();
  if (/^[A-Z]{1,6}-?\d{1,8}$/.test(value)) return decodeLlp(value,line,original);
  if (/^[LU]/.test(value) || value.length===21) return decodeCin(value,line,original);
  return {line,input:original,valid:false,entity:'Unrecognised',listing:'—',industry:'—',state:'—',year:'—',type:'—',roc:'—',errors:[`Expected a 21-character CIN (starts with L or U) or an LLPIN in the format AAA-1234. Received ${value.length} characters.`]};
}
function decodeLlp(value,line,original){
  const normalized=value.includes('-')?value:`${value.slice(0,3)}-${value.slice(3)}`;
  const errors=[];
  if (!/^[A-Z]{3}-\d{4}$/.test(value)) errors.push('LLPIN must contain exactly three letters, a hyphen and four digits (for example AAA-1234).');
  return {line,input:original,normalized,valid:errors.length===0,entity:'LLP',listing:'Not applicable',industry:'Not encoded in LLPIN',state:'Not encoded in LLPIN',year:'Not encoded in LLPIN',type:'Limited Liability Partnership',roc:'Not encoded in LLPIN',errors};
}
function decodeCin(value,line,original){
  const errors=[];
  if (value.length!==21) errors.push(`CIN must be exactly 21 characters; received ${value.length}.`);
  if (!/^[LU]/.test(value)) errors.push('Character 1 must be L (listed) or U (unlisted).');
  if (value.length>=6 && !/^\d{5}$/.test(value.slice(1,6))) errors.push('Characters 2–6 must be a five-digit industry (NIC) code.');
  if (value.length>=8 && !/^[A-Z]{2}$/.test(value.slice(6,8))) errors.push('Characters 7–8 must be a two-letter state / registration-jurisdiction code.');
  if (value.length>=8 && /^[A-Z]{2}$/.test(value.slice(6,8)) && !STATE_CODES[value.slice(6,8)]) errors.push(`Unknown state / jurisdiction code “${value.slice(6,8)}” at characters 7–8.`);
  const yearText=value.slice(8,12); const year=Number(yearText); const currentYear=new Date().getFullYear();
  if (value.length>=12 && !/^\d{4}$/.test(yearText)) errors.push('Characters 9–12 must be a four-digit incorporation year.');
  else if (value.length>=12 && (year<1850 || year>currentYear)) errors.push(`Incorporation year ${yearText} is outside the plausible range 1850–${currentYear}.`);
  const typeCode=value.slice(12,15);
  if (value.length>=15 && !/^[A-Z]{3}$/.test(typeCode)) errors.push('Characters 13–15 must be a three-letter company type code.');
  else if (value.length>=15 && !COMPANY_TYPES[typeCode]) errors.push(`Unrecognised company type code “${typeCode}” at characters 13–15.`);
  if (value.length>=21 && !/^\d{6}$/.test(value.slice(15,21))) errors.push('Characters 16–21 must be a six-digit ROC registration number.');
  const listing=value[0]==='L'?'Listed':value[0]==='U'?'Unlisted':'—';
  return {line,input:original,normalized:value,valid:errors.length===0,entity:'Company',listing,industry:/^\d{5}$/.test(value.slice(1,6))?value.slice(1,6):'—',state:STATE_CODES[value.slice(6,8)]||'—',year:/^\d{4}$/.test(yearText)?yearText:'—',type:COMPANY_TYPES[typeCode]|| (typeCode||'—'),roc:/^\d{6}$/.test(value.slice(15,21))?value.slice(15,21):'—',errors};
}
function renderResults(results){
  const valid=results.filter(r=>r.valid).length, companies=results.filter(r=>r.entity==='Company').length, llps=results.filter(r=>r.entity==='LLP').length;
  document.getElementById('stat-total').textContent=results.length;
  document.getElementById('stat-valid').textContent=valid;
  document.getElementById('stat-invalid').textContent=results.length-valid;
  document.getElementById('stat-mix').textContent=`${companies} / ${llps}`;
  document.getElementById('results-summary').textContent=`${valid} of ${results.length} identifiers passed the format check. Select any error below to see what needs attention.`;
  document.getElementById('results-body').innerHTML=results.map(r=>{
    const status=r.valid?'<span class="status valid">✓ Format valid</span>':`<span class="status invalid">! Invalid format</span><div class="error-list">${r.errors.map(escapeHtml).join('<br>')}</div>`;
    const entity=r.entity==='Company'?'Company':r.entity==='LLP'?'LLP':'—';
    return `<tr><td>${escapeHtml(r.input)}</td><td>${status}</td><td><span class="entity-tag">${entity}</span></td><td>${escapeHtml(r.listing)}</td><td>${escapeHtml(r.industry)}</td><td>${escapeHtml(r.state)}</td><td>${escapeHtml(r.year)}</td><td>${escapeHtml(r.type)}</td><td>${escapeHtml(r.roc)}</td></tr>`;
  }).join('');
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function resultsAsText(){return ['Identifier\tResult\tEntity\tListing\tIndustry / NIC\tState / jurisdiction\tYear\tCompany type\tROC serial\tErrors',...lastResults.map(r=>[r.input,r.valid?'Format valid':'Invalid',r.entity,r.listing,r.industry,r.state,r.year,r.type,r.roc,r.errors.join('; ')].join('\t'))].join('\n');}
function fallbackCopy(text){const el=document.createElement('textarea');el.value=text;document.body.appendChild(el);el.select();document.execCommand('copy');el.remove();}
function flashButton(id,label){const b=document.getElementById(id),old=b.textContent;b.textContent=label;setTimeout(()=>b.textContent=old,1800);}
function downloadCsv(){const cols=['Identifier','Format status','Entity','Listing','Industry / NIC','State / jurisdiction','Year','Company type','ROC serial','Errors'];const rows=lastResults.map(r=>[r.input,r.valid?'Format valid':'Invalid',r.entity,r.listing,r.industry,r.state,r.year,r.type,r.roc,r.errors.join('; ')]);const csv=[cols,...rows].map(row=>row.map(v=>`"${String(v??'').replace(/"/g,'""')}"`).join(',')).join('\r\n');const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8;'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='filesure-identifier-checks.csv';a.click();URL.revokeObjectURL(url);}
