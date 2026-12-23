import {useEffect,useRef,useState} from 'react'
import {AnimatePresence,MotionConfig,motion,useReducedMotion,useScroll,useTransform} from 'motion/react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import {BRAND,CONTACT,ITEMS,STEPS,PROOF,PHOTOS,waLink} from './data/panatechData'
import {Preloader,SplitText,Reveal,Magnetic,Tilt,Img} from './fx'
const NAV=[['Products','#products'],['How to order','#process'],['Gallery','#work'],['Contact','#contact']]
const wrap='mx-auto max-w-7xl px-5 md:px-10',h2='text-3xl md:text-5xl'
const hello=waLink('Assalam o alaikum, mujhe quotation chahiye.')
const ext={target:'_blank',rel:'noopener'}
const Brand=()=>BRAND.logo?<img src={BRAND.logo} alt={BRAND.name} className="h-9"/>:<span className="font-display text-xl">{BRAND.short}</span>

function Nav(){
 const [open,setOpen]=useState(false)
 return <header className="fixed inset-x-3 top-3 z-30"><div className="mx-auto max-w-7xl rounded-2xl bg-white/85 px-5 py-2 backdrop-blur-md">
  <nav className="flex items-center justify-between"><a href="#top"><Brand/></a>
   <div className="hidden gap-8 md:flex">{NAV.map(([t,h])=><a key={h} href={h}>{t}</a>)}</div>
   <a href={hello} {...ext} className="hidden rounded-full bg-volt px-5 py-2.5 font-bold md:block">WhatsApp quote</a>
   <button className="min-h-[44px] font-bold md:hidden" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}</button></nav>
  {open&&<div className="md:hidden">{NAV.map(([t,h])=><a key={h} href={h} onClick={()=>setOpen(false)} className="block py-3">{t}</a>)}<a href={hello} {...ext} className="block py-3 font-bold">WhatsApp quote</a></div>}
 </div></header>}

function Modal({item,close}){
 const btn=useRef(null)
 useEffect(()=>{const last=document.activeElement;btn.current.focus();const k=e=>e.key==='Escape'&&close();addEventListener('keydown',k);return()=>{removeEventListener('keydown',k);last?.focus()}},[])
 return <motion.div data-lenis-prevent onClick={close} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-40 grid place-items-end overflow-y-auto bg-ink/70 p-3 md:place-items-center">
  <motion.div role="dialog" aria-modal="true" aria-label={item.title} onClick={e=>e.stopPropagation()} initial={{y:40}} animate={{y:0}} className="w-full max-w-lg rounded-3xl bg-paper p-5">
   <Img src={PHOTOS[item.imageSlot]} alt={item.title} className="h-52 w-full rounded-2xl"/>
   <h3 className="mt-4 text-2xl">{item.title}</h3><p className="mt-2">{item.shortSpec}</p><p className="mt-2 font-bold">{item.price}</p>
   {!item.verified&&<p className="mt-2 text-sm text-neutral-600">Please confirm availability with us.</p>}
   <div className="mt-5 flex gap-3"><a href={waLink(item.inquiryMessage)} {...ext} className="rounded-full bg-volt px-6 py-3 font-bold">Ask on WhatsApp</a><button ref={btn} onClick={close} className="px-4">Close</button></div>
  </motion.div></motion.div>}

function Catalog(){
 const [cat,setCat]=useState('All'),[sel,setSel]=useState(null)
 const cats=['All',...new Set(ITEMS.map(i=>i.category))]
 return <section id="products" className={`${wrap} py-20`}><h2 className={h2}>Products and services</h2>
  <div className="mt-6 flex flex-wrap gap-2">{cats.map(c=><button key={c} aria-pressed={c===cat} onClick={()=>setCat(c)} className={`min-h-[44px] rounded-full border border-ink px-5 ${c===cat?'bg-ink text-white':''}`}>{c}</button>)}</div>
  <div className="mt-10 grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{ITEMS.filter(i=>cat==='All'||i.category===cat).map(i=><Tilt key={i.id}>
   <button onClick={()=>setSel(i)} className="group w-full text-left"><div className="overflow-hidden rounded-2xl"><Img src={PHOTOS[i.imageSlot]} alt={i.title} className="h-64 w-full transition-transform duration-700 group-hover:scale-105"/></div>
    <h3 className="mt-3 text-xl">{i.title}</h3><p className="text-neutral-600">{i.price}</p></button></Tilt>)}</div>
  <AnimatePresence>{sel&&<Modal item={sel} close={()=>setSel(null)}/>}</AnimatePresence></section>}

function Marquee(){
 const list=ITEMS.slice(3)
 return <div className="overflow-hidden bg-ink py-4"><motion.div className="flex w-max" animate={{x:['0%','-50%']}} transition={{duration:35,ease:'linear',repeat:Infinity}}>
  {[...list,...list].map((i,k)=><div key={k} className="relative mr-4 h-40 w-64 overflow-hidden rounded-xl md:h-56 md:w-96"><Img src={PHOTOS[i.imageSlot]} alt={i.title} className="h-full w-full"/><p className="absolute inset-x-0 bottom-0 bg-ink/70 px-3 py-2 text-white">{i.title}</p></div>)}</motion.div></div>}

function Band(){
 const ref=useRef(null),still=useReducedMotion()
 const {scrollYProgress}=useScroll({target:ref,offset:['start end','end start']})
 const y=useTransform(scrollYProgress,[0,1],still?['0%','0%']:['-12%','12%'])
 return <section ref={ref} className="relative h-[60svh] overflow-hidden bg-ink"><motion.div style={{y}} className="absolute -inset-y-[15%] inset-x-0"><Img src={PHOTOS.band} alt="Solar panel being installed" className="h-full w-full"/></motion.div>
  <div className="absolute inset-0 flex items-end bg-ink/40"><p className={`${wrap} w-full pb-10 font-display text-3xl text-white md:text-6xl`}>Planning a solar setup? Ask us.</p></div></section>}

export default function App(){
 const [loading,setLoading]=useState(true),still=useReducedMotion()
 useEffect(()=>{if(still)return;const l=new Lenis({autoRaf:true,anchors:true});return()=>l.destroy()},[still])
 useEffect(()=>{document.documentElement.style.overflow=loading?'hidden':''},[loading])
 return <MotionConfig reducedMotion="user">
  <AnimatePresence>{loading&&<Preloader onDone={()=>setLoading(false)}/>}</AnimatePresence><Nav/>
  <main><section id="top" className="relative flex min-h-[90svh] items-end overflow-hidden bg-ink text-white">
    {<motion.div className="absolute inset-0" initial={{scale:1.15}} animate={loading?{}:{scale:1}} transition={{duration:1.8}}><Img src={PHOTOS.hero} alt="Solar panel installation" className="h-full w-full opacity-50"/></motion.div>}
    <div className={`${wrap} relative w-full pb-16`}><h1 className="text-[12vw] leading-none md:text-8xl"><SplitText show={!loading} lines={BRAND.heroLines}/></h1>
     <p className="mt-5 max-w-xl text-lg">{BRAND.tagline}</p>
     <div className="mt-8 flex flex-wrap gap-3"><Magnetic href={hello} {...ext} className="bg-volt text-ink">WhatsApp quote</Magnetic><Magnetic href="#products" className="border border-white/60">See products</Magnetic></div></div></section>
   <Marquee/>
   <Reveal className={`${wrap} grid items-center gap-10 py-20 md:grid-cols-2`}><p className="font-display text-2xl md:text-4xl">{BRAND.about}</p>
    <motion.div className="overflow-hidden rounded-3xl" initial={{scale:.92}} whileInView={{scale:1}} viewport={{once:true}} transition={{duration:1}}><Img src={PHOTOS.about} alt="Worker fitting a solar panel" className="aspect-[4/5] w-full"/></motion.div></Reveal>
   <Catalog/><Band/>
   <section id="process" className="bg-white py-20"><div className={wrap}><h2 className={h2}>How to order</h2><ol className="mt-8">{STEPS.map(([t,d],i)=><li key={t} className="grid items-center gap-4 border-t border-neutral-300 py-6 md:grid-cols-[14rem_1fr_1fr]"><Img src={PHOTOS[['energy-products','shop','about'][i]]} alt={t} className="h-36 w-full rounded-2xl"/><h3 className="text-2xl">{i+1}. {t}</h3><p>{d}</p></li>)}</ol></div></section>
   <section id="work" className="py-20"><h2 className={`${wrap} ${h2}`}>Gallery</h2><p className={`${wrap} mt-2 text-neutral-600`}>Stock photos for illustration.</p>
    <div data-lenis-prevent-horizontal className="mt-8 flex snap-x gap-4 overflow-x-auto px-5 pb-4 md:px-10">{PROOF.map(p=><figure key={p.id} className="w-[78vw] shrink-0 snap-start md:w-[32vw]"><Img src={PHOTOS[p.id]} alt={p.label} className="aspect-[4/5] w-full rounded-2xl"/><figcaption className="mt-3">{p.label}</figcaption></figure>)}</div></section>
  </main>
  <footer id="contact" className="bg-ink py-20 text-white"><div className={wrap}><h2 className="text-4xl md:text-6xl">Ask for a quote</h2>
   <Img src={PHOTOS.hero} alt="Solar panels" className="mt-8 h-56 w-full rounded-3xl md:h-80"/><address className="mt-8 space-y-3 not-italic">
    <p>{CONTACT.address}</p><p><a href={`tel:${CONTACT.phone.replace(/ /g,'')}`}>{CONTACT.phone}</a></p><p><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
    {CONTACT.hours&&<p>{CONTACT.hours}</p>}<p><a href={CONTACT.facebook} {...ext} className="underline">Facebook page</a></p></address>
   <a href={hello} {...ext} className="mt-8 inline-block rounded-full bg-volt px-7 py-3 font-bold text-ink">Message on WhatsApp</a>
   <p className="mt-12 text-white/60">© {new Date().getFullYear()} {BRAND.name}</p></div></footer>
 </MotionConfig>}
