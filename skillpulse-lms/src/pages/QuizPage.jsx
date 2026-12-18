import { useState } from 'react';
const Q=[{q:'LIFO structure?',o:['Queue','Stack','Tree','Graph'],a:1},{q:'Tailwind v4 dark directive?',o:['@dark-mode','@theme-dark','@custom-variant','@variant-class'],a:2}];
export default function QuizPage(){
const [s,setS]=useState({});const [done,setDone]=useState(false);
const score=Q.reduce((n,x,i)=>n+(s[i]===x.a?1:0),0);
return(<div className="space-y-4 max-w-2xl"><h2 className="text-xl font-bold">Quick Practice Quiz</h2>{Q.map((x,i)=>(<div key={x.q} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 space-y-2"><p className="font-medium">{i+1}. {x.q}</p><div className="grid gap-2 sm:grid-cols-2">{x.o.map((opt,o)=>(<button key={opt} type="button" onClick={()=>setS(p=>({...p,[i]:o}))} className={"rounded-lg border px-3 py-2 text-left text-sm "+(s[i]===o?"border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50":"border-slate-200 dark:border-slate-800")}>{opt}</button>))}</div></div>))}<div className="flex items-center gap-4"><button type="button" onClick={()=>setDone(true)} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500">Submit Quiz</button>{done&&<span className="text-sm font-semibold">Score: {score} / {Q.length}</span>}</div></div>);
}
