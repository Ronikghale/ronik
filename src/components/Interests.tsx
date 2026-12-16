'use client';
import {useState} from 'react';
import {BrainCircuit,Code2,Mic2} from 'lucide-react';
import {portfolio} from '@/data/portfolio';
const descriptions=['Exploring how machines learn from data and perceive the world.','Building thoughtful interfaces and the systems behind them.','Making complex ideas approachable through conversation and community.'];
export default function Interests(){const [active,setActive]=useState<number|null>(null);return <div className="interest-list">{portfolio.interests.map((item,i)=><div className={'interest-item'+(active===i?' selected':'')} key={item} onMouseEnter={()=>setActive(i)} onMouseLeave={()=>setActive(null)}><button onClick={()=>setActive(active===i?null:i)} aria-expanded={active===i}><span className="interest-icon">{i===0?<BrainCircuit/>:i===1?<Code2/>:<Mic2/>}</span><span>{item}</span><span className="count">0{i+1}</span></button><div className="interest-detail" aria-hidden={active!==i}><p>{descriptions[i]}</p><div className={`interest-visual visual-${i}`} aria-hidden="true">{i===0?<span>✳ · ✳ · ✳</span>:i===1?<span>&lt; ideas /&gt;</span>:<span>▂ ▅ ▇ ▃ ▆ ▂</span>}</div></div></div>)}</div>}
