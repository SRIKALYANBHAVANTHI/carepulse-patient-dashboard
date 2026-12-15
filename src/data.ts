export type Patient = {
 id:string; name:string; initials:string; age:number; pronouns:string; condition:string;
 status:'Stable'|'Review due'|'Monitoring'; lastVisit:string; bloodPressure:string;
 heartRate:number; temperature:number; oxygen:number; allergies:string[]; medications:string[];
};
// Fictional records for demonstration. No real patient information is used.
export const patients:Patient[]=[
{id:'CP-1048',name:'Maya Chen',initials:'MC',age:42,pronouns:'she/her',condition:'Hypertension',status:'Stable',lastVisit:'Dec 12, 2026',bloodPressure:'122/81',heartRate:72,temperature:36.8,oxygen:98,allergies:['Penicillin'],medications:['Lisinopril · 10 mg','Vitamin D · 1000 IU']},
{id:'CP-1052',name:'Noah Williams',initials:'NW',age:56,pronouns:'he/him',condition:'Type 2 diabetes',status:'Monitoring',lastVisit:'Dec 10, 2026',bloodPressure:'130/84',heartRate:78,temperature:37,oxygen:97,allergies:['Latex'],medications:['Metformin · 500 mg','Atorvastatin · 20 mg']},
{id:'CP-1061',name:'Ava Patel',initials:'AP',age:34,pronouns:'she/her',condition:'Migraine',status:'Review due',lastVisit:'Dec 08, 2026',bloodPressure:'116/76',heartRate:68,temperature:36.6,oxygen:99,allergies:[],medications:['Sumatriptan · 50 mg']},
{id:'CP-1074',name:'Ethan Brooks',initials:'EB',age:67,pronouns:'he/him',condition:'COPD',status:'Monitoring',lastVisit:'Dec 06, 2026',bloodPressure:'128/82',heartRate:84,temperature:36.9,oxygen:94,allergies:['Sulfa drugs'],medications:['Tiotropium · 18 mcg','Albuterol · as needed']},
{id:'CP-1080',name:'Sofia Garcia',initials:'SG',age:29,pronouns:'she/her',condition:'Asthma',status:'Stable',lastVisit:'Dec 03, 2026',bloodPressure:'112/74',heartRate:70,temperature:36.7,oxygen:99,allergies:['Dust mites'],medications:['Budesonide · 200 mcg']}
];
export const trend=[{day:'Nov 18',systolic:132,diastolic:86},{day:'Nov 22',systolic:129,diastolic:84},{day:'Nov 26',systolic:127,diastolic:83},{day:'Nov 30',systolic:130,diastolic:85},{day:'Dec 04',systolic:125,diastolic:82},{day:'Dec 08',systolic:124,diastolic:80},{day:'Dec 12',systolic:122,diastolic:81}];
export const appointments=[{id:1,time:'09:30 AM',patient:'Maya Chen',kind:'Follow-up · Blood pressure',clinician:'Dr. Olivia Bennett',color:'blue'},{id:2,time:'10:15 AM',patient:'Noah Williams',kind:'Lab review · HbA1c',clinician:'Dr. James Carter',color:'violet'},{id:3,time:'11:00 AM',patient:'Ava Patel',kind:'Consultation · Neurology',clinician:'Dr. Olivia Bennett',color:'orange'}];
export const activities=[{title:'Blood pressure recorded',detail:'Maya Chen · 122/81 mmHg',when:'18 min ago',type:'activity'},{title:'Lab results received',detail:'Noah Williams · HbA1c panel',when:'46 min ago',type:'lab'},{title:'Care plan updated',detail:'Ethan Brooks · Respiratory review',when:'2 hours ago',type:'plan'}];