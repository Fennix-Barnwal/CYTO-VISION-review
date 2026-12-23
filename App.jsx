import {useEffect,useState} from 'react'
import {AnimatePresence,motion,useReducedMotion} from 'framer-motion'

const EASE=[.2,.8,.2,1]
const focusPull={initial:{opacity:0,y:18,filter:'blur(8px)'},animate:{opacity:1,y:0,filter:'blur(0px)'},exit:{opacity:0,y:-12,filter:'blur(8px)'},transition:{duration:.45,ease:EASE}}
const FEATURES=['3D microscope CAD','Specimen explorer','Optical bench','Vision pipeline','Analysis console','Calculators']
const WORDS=['Needs work','Could be better','Good','Really good','Outstanding']
const STEPS=['Rating','Highlights','Note']

function Cell({level}){return <div className="gorb fr" aria-hidden="true">
<svg viewBox="0 0 200 200">
<motion.g animate={{rotate:360}} transition={{duration:70,repeat:Infinity,ease:'linear'}} style={{originX:'50%',originY:'50%'}}><circle cx="100" cy="100" r="92" fill="none" stroke="#9B6DFF" strokeWidth="4" strokeDasharray=".6 6"/></motion.g>
<circle cx="100" cy="100" r="72" fill="url(#glass)" stroke="#d9ccff" strokeOpacity=".5"/>
<defs><radialGradient id="glass" cx=".35" cy=".3"><stop offset="0" stopColor="#9B6DFF" stopOpacity=".45"/><stop offset=".7" stopColor="#713BFF" stopOpacity=".1"/><stop offset="1" stopColor="#D85CFF" stopOpacity=".55"/></radialGradient></defs>
<motion.circle cx="108" cy="94" fill="#D85CFF" animate={{r:18+level*4,opacity:.45+level*.11}} initial={{r:18}}/>
<g fill="none" stroke="#43D9E9" strokeWidth="1.5"><ellipse cx="66" cy="122" rx="16" ry="8" transform="rotate(35 66 122)"/><ellipse cx="118" cy="142" rx="13" ry="7" transform="rotate(-20 118 142)"/><circle cx="64" cy="76" r="6"/><path d="M128 62q10-8 14 4t14 4"/></g>
</svg><span className="scale">Illustration</span></div>}

export default function App(){
 const calm=useReducedMotion()
 const [intro,setIntro]=useState(!calm),[step,setStep]=useState(0),[rating,setRating]=useState(0),[picks,setPicks]=useState([])
 const [note,setNote]=useState(''),[name,setName]=useState(''),[trap,setTrap]=useState(''),[state,setState]=useState('idle')
 useEffect(()=>{if(!intro)return;const t=setTimeout(()=>setIntro(false),2400);return()=>clearTimeout(t)},[intro])
 const toggle=f=>setPicks(p=>p.includes(f)?p.filter(x=>x!==f):[...p,f])
 async function send(e){e.preventDefault();setState('sending')
  try{const r=await fetch('/api/review',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({rating,picks,note,name,website:trap}),signal:AbortSignal.timeout?.(10000)})
   if(!r.ok||!(await r.json()).ok)throw 0;setState('done')}catch{setState('error')}}
 const done=state==='done'
 return <>
 <AnimatePresence>{intro&&<motion.div className="intro" exit={{opacity:0,filter:'blur(12px)'}}>
  <div aria-label="CYTO-VISION">{[...'CYTO-VISION'].map((c,i)=><motion.b key={i} {...focusPull} transition={{delay:i*.06}}>{c}</motion.b>)}</div>
  <motion.p {...focusPull} transition={{delay:.8}}>See what the eye cannot.</motion.p>
  <button className="ghost" onClick={()=>setIntro(false)}>Skip intro</button></motion.div>}</AnimatePresence>
 <div className="dust" aria-hidden="true"/>
 <header><strong>CYTO-VISION</strong><span className="lab">{done?'Complete':`0${step+1} / 03`}</span></header>
 {!intro&&<main>
  <motion.section className="hero" {...focusPull}>
   <h1><span>SEE IT?</span><span className="o">RATE IT.</span></h1>
   <p>Three quick steps about your visit.</p><Cell level={rating}/>
  </motion.section>
  <section className="panel fr">
   <ol className="ruler" aria-label="Progress">{STEPS.map((s,i)=><li key={s} className={i<=step||done?'on':''}>{s}</li>)}</ol>
   <form onSubmit={send}><AnimatePresence mode="wait">
   <motion.div key={done?'done':step} {...focusPull} onAnimationComplete={v=>{if(v.opacity===1&&(step||done))document.querySelector('h2')?.focus({preventScroll:true})}}>
   {done?<div className="done" role="status"><svg viewBox="0 0 100 100">{['M50 5a45 45 0 1 1-.1 0','M29 52l14 14 29-31'].map((d,i)=><motion.path key={d} d={d} initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:.8,delay:i*.6}}/>)}</svg><h2 tabIndex={-1}>Review sent</h2><p>Thank you for taking a closer look with us.</p></div>
   :step===0?<><h2 tabIndex={-1}>How was <em className="o">your view?</em></h2>
     <div className="stars">{WORDS.map((w,i)=><motion.button type="button" key={w} aria-label={`${i+1} of 5 stars`} aria-pressed={rating===i+1} className={i<rating?'lit':''} onClick={()=>setRating(i+1)} whileHover={{y:-4}} whileTap={{scale:.8}} animate={{scale:i<rating?[1,1.3,1]:1}} transition={{delay:i*.05,duration:.35}}>★</motion.button>)}</div>
     <p className="word" aria-live="polite">{WORDS[rating-1]||'Tap a star'}</p></>
   :step===1?<><h2 tabIndex={-1}>What <em className="o">stood out?</em></h2><p>Pick any, or none.</p>
     <div className="cards">{FEATURES.map((f,i)=><motion.button type="button" key={f} className="fr" aria-pressed={picks.includes(f)} onClick={()=>toggle(f)} whileTap={{scale:.95}} {...focusPull} transition={{delay:i*.05}}>{f}</motion.button>)}</div></>
   :<><h2 tabIndex={-1}>Anything <em className="o">to add?</em></h2><p>Both fields are optional.</p>
     <label>Your comment<textarea rows="3" maxLength="500" value={note} onChange={e=>setNote(e.target.value)}/></label>
     <label>Your name<input maxLength="60" value={name} onChange={e=>setName(e.target.value)}/></label>
     <input className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={e=>setTrap(e.target.value)}/>
     {state==='error'&&<p className="err" role="alert">Your review was not saved. Please try again.</p>}</>}
   </motion.div></AnimatePresence>
   {!done&&<div className="nav">{step>0&&<button type="button" className="ghost" onClick={()=>setStep(step-1)}>Back</button>}
     {step<2?<button key="next" type="button" className="go" disabled={!rating} onClick={()=>setStep(step+1)}>{step?'Add a note':'Choose highlights'}</button>
     :<button key="send" className="go" disabled={state==='sending'}>{state==='sending'?'Sending…':'Send review'}</button>}</div>}
   </form>
   <p className="hud">rating {rating}/5<span>highlights {picks.length}/6</span></p>
  </section>
 </main>}
 </>}
