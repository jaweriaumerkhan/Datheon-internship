export const ls={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
export const iso=d=>{const x=new Date(d);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
export const off=n=>{const d=new Date();d.setDate(d.getDate()+n);return iso(d)};
export const TODAY=iso(new Date());
export const fmtD=s=>new Date(s+'T00:00').toLocaleDateString('en',{month:'short',day:'numeric',year:'numeric'});
export const ago=t=>{const m=Math.max(1,Math.round((Date.now()-t)/6e4));return m<60?m+' min ago':Math.round(m/60)+' hours ago'};
export const isOd=t=>!t.done&&t.due<TODAY;
export const COL={Study:'#7c5cff',Personal:'#2ecc9a',Work:'#ffa24a'};
export const SEED=[
{id:1,title:'Complete DSA assignment',notes:'Practice arrays and linked lists',cat:'Study',due:off(1),pri:'High',done:true},
{id:2,title:'Design portfolio website',notes:'Add animations and multiple pages',cat:'Personal',due:off(3),pri:'Medium',done:false},
{id:3,title:'Buy groceries',notes:'Milk, eggs, fruits, vegetables',cat:'Personal',due:off(2),pri:'Low',done:false},
{id:4,title:'Bano Qabil invigilation',notes:'Alkhidmat Institute',cat:'Work',due:off(-1),pri:'High',done:false},
{id:5,title:'Plantation Drive Report',notes:'PECHS College',cat:'Work',due:off(0),pri:'Medium',done:false},
{id:6,title:'Read Quran (Surah Al-Munafiqun)',notes:'Verses 1-11',cat:'Study',due:off(4),pri:'Low',done:false},
{id:7,title:'Revise CSS Grid',notes:'Practice layouts',cat:'Study',due:off(-3),pri:'Medium',done:true},
{id:8,title:'Push code to GitHub',notes:'Portfolio repo',cat:'Work',due:off(-2),pri:'Low',done:true}];
