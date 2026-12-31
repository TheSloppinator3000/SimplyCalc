'use strict';
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
const num=n=>new Intl.NumberFormat('en-US',{maximumFractionDigits:8}).format(n);
function calculate(kind,v){
 const n=k=>{if(v[k]===''||v[k]==null)throw Error('Enter all values.');const x=Number(v[k]);if(!Number.isFinite(x)||x<0||x>1e9)throw Error('Enter a number between 0 and 1 billion.');return x;};
 if(kind==='age'){const parse=x=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(x))throw Error('Enter valid dates.');const d=new Date(x+'T00:00:00Z');if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==x)throw Error('Enter valid dates.');return d;};const a=parse(v.birth),b=parse(v.asof);if(b<a)throw Error('As-of date must not precede birth date.');let y=b.getUTCFullYear()-a.getUTCFullYear();if(b.getUTCMonth()<a.getUTCMonth()||(b.getUTCMonth()===a.getUTCMonth()&&b.getUTCDate()<a.getUTCDate()))y--;return `${y} completed years\n${(b-a)/86400000} total days`;}
 if(kind==='percentage'){const a=n('value'),r=n('rate');if(v.mode==='ratio'){if(!r)throw Error('Comparison number must be greater than zero.');return num(a/r*100)+'%';}return num(a*r/100);}
 if(kind==='hourly-pay'){const h=n('hours'),w=n('weeks'),weekly=n('rate')*h;if(h>168||w>53)throw Error('Use at most 168 hours per week and 53 paid weeks.');return `Weekly: ${money(weekly)}\nMonthly average: ${money(weekly*w/12)}\nAnnual: ${money(weekly*w)}`;}
 const p=n('price'),r=n('rate'),amount=p*r/100;
 if(kind==='discount'){if(r>100)throw Error('Discount cannot exceed 100%.');return `Savings: ${money(amount)}\nFinal price: ${money(p-amount)}`;}
 if(kind==='sales-tax')return `Tax: ${money(amount)}\nTotal: ${money(p+amount)}`;
 if(kind==='tip'){const people=n('people');if(!Number.isInteger(people)||people<1)throw Error('Enter a positive whole number of people.');return `Tip: ${money(amount)}\nTotal: ${money(p+amount)}\nPer person (rounded): ${money((p+amount)/people)}`;}
 throw Error('Unknown calculator.');
}
if(typeof module!=='undefined')module.exports=calculate;
if(typeof document!=='undefined'){const f=document.querySelector('form[data-calc]');if(f){if(f.elements.asof){const d=new Date();f.elements.asof.value=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}f.addEventListener('submit',e=>{e.preventDefault();try{f.querySelector('output').textContent=calculate(f.dataset.calc,Object.fromEntries(new FormData(f)));}catch(err){f.querySelector('output').textContent=err.message;}});f.addEventListener('input',()=>{f.querySelector('output').textContent='';});}}
