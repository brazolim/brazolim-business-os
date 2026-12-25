export const SCHEMA_VERSION=1;
export const CATEGORIES={income:['sale','service','otherIncome'],expense:['inventory','rent','utilities','marketing','payroll','tax','otherExpense']};
export const TYPES=['income','expense'];
export const CONTACT_TYPES=['customer','supplier'];
export function amountToCents(value){
  const raw=String(value).trim().replace(',','.');
  if(!/^\d+(\.\d{1,2})?$/.test(raw))throw new Error('invalidAmount');
  const [a,b='']=raw.split('.');const cents=Number(a)*100+Number(b.padEnd(2,'0'));
  if(!Number.isSafeInteger(cents)||cents<=0||cents>99999999999)throw new Error('invalidAmount');return cents;
}
export function today(date=new Date()){return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-')}
export function validDate(s){if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;const d=new Date(s+'T12:00:00Z');return !isNaN(d)&&d.toISOString().slice(0,10)===s;}
export function makeEntry(raw,id){
 const description=String(raw.description??'').trim(),type=raw.type,date=raw.date,category=raw.category;
 if(!description||description.length>120)throw new Error('invalidDescription');
 if(!validDate(date))throw new Error('invalidDate');
 if(!TYPES.includes(type)||!CATEGORIES[type].includes(category))throw new Error('invalidCategory');
 const cents=raw.cents===undefined?amountToCents(raw.amount):raw.cents;
 if(!Number.isSafeInteger(cents)||cents<=0||cents>99999999999)throw new Error('invalidAmount');
 return {id:String(id),description,type,date,category,cents,contactId:String(raw.contactId??''),notes:String(raw.notes??'').trim().slice(0,500)};
}
export function makeContact(raw,id){
 const name=String(raw.name??'').trim(),type=raw.type;
 if(!name||name.length>120)throw new Error('invalidName');
 if(!CONTACT_TYPES.includes(type))throw new Error('invalidContactType');
 return {id:String(id),name,type,email:String(raw.email??'').trim().slice(0,160),phone:String(raw.phone??'').trim().slice(0,40),notes:String(raw.notes??'').trim().slice(0,500)};
}
export function totals(entries){return entries.reduce((acc,e)=>{acc[e.type]+=e.cents;acc.balance=acc.income-acc.expense;if(e.type==='income'&&e.category==='sale')acc.sales+=e.cents;return acc;},{income:0,expense:0,balance:0,sales:0});}
export function periodEntries(entries,month='all'){return month==='all'?entries:entries.filter(e=>e.date.startsWith(month+'-'))}
export function recentMonths(end=new Date(),count=6){return Array.from({length:count},(_,i)=>{const d=new Date(end.getFullYear(),end.getMonth()-count+1+i,1);return today(d).slice(0,7)})}
export function cashFlow(entries,months){return months.map(month=>({month,...totals(periodEntries(entries,month))}))}
export function expenseCategories(entries){const result={};for(const e of entries)if(e.type==='expense')result[e.category]=(result[e.category]||0)+e.cents;return Object.entries(result).sort((a,b)=>b[1]-a[1]);}
export function sortedEntries(entries){return [...entries].sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id));}
export function csvCell(value){let s=String(value??'');if(/^[\s]*[=+@-]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';}
export function toCSV(headers,rows){return '\uFEFF'+[headers,...rows].map(r=>r.map(csvCell).join(';')).join('\r\n');}
export function initialState(){return{version:SCHEMA_VERSION,language:'pt',businessName:'',currency:'BRL',demo:false,entries:[],contacts:[]};}
export function validateState(input){
 if(!input||input.version!==SCHEMA_VERSION||!Array.isArray(input.entries)||!Array.isArray(input.contacts)||input.entries.length>20000||input.contacts.length>20000)throw new Error('invalidBackup');
 const validId=id=>typeof id==='string'&&/^[a-zA-Z0-9_-]{1,80}$/.test(id);
 const contacts=input.contacts.map(c=>{if(!c||!validId(c.id))throw new Error('invalidBackup');return makeContact(c,c.id)});
 const ids=new Set(contacts.map(c=>c.id));if(ids.size!==contacts.length)throw new Error('invalidBackup');
 const entries=input.entries.map(e=>{if(!e||!validId(e.id))throw new Error('invalidBackup');const v=makeEntry(e,e.id);if(v.contactId&&!ids.has(v.contactId))throw new Error('invalidBackup');return v;});
 if(new Set(entries.map(e=>e.id)).size!==entries.length)throw new Error('invalidBackup');
 return{version:SCHEMA_VERSION,language:input.language==='en'?'en':'pt',businessName:String(input.businessName??'').slice(0,70),currency:input.currency==='USD'?'USD':'BRL',demo:input.demo===true,contacts,entries};
}
export function demoState(date=new Date()){
 const state=initialState();state.demo=true;state.businessName='Brazolim Demo';
 state.contacts=[{id:'demo-c1',name:'Studio Aurora',type:'customer',email:'',phone:'',notes:''},{id:'demo-c2',name:'Mercado Horizonte',type:'customer',email:'',phone:'',notes:''},{id:'demo-c3',name:'Papelaria Central',type:'supplier',email:'',phone:'',notes:''}];
 const rows=[['Website project','income','service',340000,'demo-c1'],['Product order','income','sale',185000,'demo-c2'],['Supplies','expense','inventory',92000,'demo-c3'],['Office rent','expense','rent',108000,''],['Digital campaign','expense','marketing',44000,''],['Utilities','expense','utilities',26500,''],['Consulting','income','service',230000,'demo-c1'],['New order','income','sale',155000,'demo-c2']];
 state.entries=recentMonths(date).flatMap((month,i)=>rows.map((r,j)=>makeEntry({description:r[0],type:r[1],category:r[2],cents:Math.round(r[3]*(.65+i*.08)),contactId:r[4],date:month+'-'+String(Math.min(2+j*3,month===today(date).slice(0,7)?date.getDate():25)).padStart(2,'0')},'demo-'+i+'-'+j)));
 return state;
}
