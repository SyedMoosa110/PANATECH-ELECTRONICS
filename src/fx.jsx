import {useEffect,useState} from 'react'
import {motion,AnimatePresence,useMotionValue,useSpring,animate} from 'motion/react'
export const ease=[.76,0,.24,1]
const ART=[[/inverter/i,'inverter'],[/ups|batter/i,'battery'],[/stabil|breaker|electrical|maintenance|engineer|choose/i,'panel'],[/generator/i,'generator'],[/solar|energy/i,'solar']]
export function Img({src,alt,className=''}){
 const [bad,setBad]=useState(false)
 const art=`/art/${ART.find(([r])=>r.test(alt))?.[1]||'tools'}.svg`
 return <img src={bad||!src?art:src} alt={alt} onError={()=>setBad(true)} style={{background:`url(${art}) center/cover`}} className={`object-cover ${className}`}/>}
export function Preloader({onDone}){
 const [n,setN]=useState(0)
 useEffect(()=>{const c=animate(0,100,{duration:1.8,ease:'easeInOut',onUpdate:v=>setN(Math.round(v)),onComplete:onDone});return()=>c.stop()},[])
 return <motion.div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ink text-white"
  exit={{clipPath:'inset(0 0 100% 0)'}} initial={{clipPath:'inset(0 0 0% 0)'}} transition={{duration:.9,ease}}>
  <div className="overflow-hidden"><motion.p initial={{y:'100%'}} animate={{y:0}} transition={{duration:.8,ease}} className="font-display text-4xl md:text-6xl">PANATECH</motion.p></div>
  <p className="mt-2 text-sm text-white/60">Electronics</p>
  <div className="mt-8 h-px w-56 bg-white/20"><div className="h-px bg-volt" style={{width:n+'%'}}/></div>
  <p className="mt-3 tabular-nums">{n}%</p></motion.div>}
export function SplitText({lines,show}){
 return lines.map((l,i)=><span key={l} className="block overflow-hidden pb-1"><motion.span className="block"
  initial={{y:'110%'}} animate={show?{y:0}:{}} transition={{delay:.25+i*.12,duration:1,ease}}>{l}</motion.span></span>)}
export const Reveal=({children,className})=><motion.div className={className} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-60px'}} transition={{duration:.7}}>{children}</motion.div>
export function Magnetic({children,className,...p}){
 const x=useSpring(useMotionValue(0)),y=useSpring(useMotionValue(0))
 return <motion.a {...p} style={{x,y}} className={`inline-flex min-h-[48px] items-center rounded-full px-6 font-bold ${className}`}
  onPointerMove={e=>{if(e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();x.set((e.clientX-r.x-r.width/2)*.25);y.set((e.clientY-r.y-r.height/2)*.25)}}
  onPointerLeave={()=>{x.set(0);y.set(0)}}>{children}</motion.a>}
export function Tilt({children,className}){
 const a=useSpring(0),b=useSpring(0)
 return <motion.div className={className} style={{rotateX:a,rotateY:b,transformPerspective:1000}}
  onPointerMove={e=>{if(e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();b.set(((e.clientX-r.x)/r.width-.5)*6);a.set((.5-(e.clientY-r.y)/r.height)*6)}}
  onPointerLeave={()=>{a.set(0);b.set(0)}}>{children}</motion.div>}
