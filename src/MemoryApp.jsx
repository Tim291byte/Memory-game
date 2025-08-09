/* v3-Code – identisch zu deiner Canvas-Datei, nur als Default-Export "MemoryApp" */
import React, { useEffect, useMemo, useState } from "react";
import { Info, RotateCcw, Trophy, Users, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const clamp = (x, a, b) => Math.min(Math.max(x, a), b);
function shuffle(array){const a=array.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function sample(array,n){const copy=array.slice();const out=[];while(out.length<n&&copy.length>0){const idx=Math.floor(Math.random()*copy.length);out.push(copy.splice(idx,1)[0]);}return out;}
function hashStr(s){let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function rand01(seed){let x=seed+0x6D2B79F5;x=Math.imul(x^(x>>>15),1|x);x^=x+Math.imul(x^(x>>>7),61|x);return((x^(x>>>14))>>>0)/4294967296;}
function randRange(seed,min,max){return min+rand01(seed)*(max-min);}
const FILEPATH=(file)=>`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}`;
const FILEPAGE=(file)=>`https://commons.wikimedia.org/wiki/${encodeURIComponent(file)}`;

const IMAGE_POOL=[
  { city:"Münster", label:"Prinzipalmarkt (2022)", file:"Münster, Prinzipalmarkt -- 2022 -- 0248.jpg" },
  { city:"Münster", label:"Prinzipalmarkt – Arkaden (2022)", file:"Münster, Prinzipalmarkt, Arkaden -- 2022 -- 5160.jpg" },
  { city:"Münster", label:"Prinzipalmarkt (2020)", file:"Münster, Prinzipalmarkt -- 2020 -- 3929.jpg" },
  { city:"Münster", label:"St.-Paulus-Dom – Portal (2021)", file:"Münster, St.-Paulus-Dom, Paradies-Portal -- 2021 -- 5224.jpg" },
  { city:"Münster", label:"St.-Paulus-Dom (2006)", file:"Muenster_Dom_4784.jpg" },
  { city:"Münster", label:"Aasee (2021)", file:"Münster, Aasee -- 2021 -- 9792.jpg" },
  { city:"Münster", label:"Aasee (2020)", file:"Münster, Aasee -- 2020 -- 9282-6.jpg" },
  { city:"Münster", label:"Aasee – Skulptur »Pier« (2020)", file:"Münster, Aasee, Pier -- 2020 -- 9215-7.jpg" },
  { city:"Münster", label:"Schloss Münster (2024)", file:"Münster, Fürstbischöfliches Schloss -- 2024 -- 2341.jpg" },
  { city:"Münster", label:"Schloss Münster (2020)", file:"Münster, Fürstbischöfliches Schloss -- 2020 -- 6397.jpg" },
  { city:"Münster", label:"Schloss Münster (2006)", file:"Muenster_Schloss_6701.jpg" },
  { city:"Münster", label:"Überwasserkirche (2020)", file:"Münster, Überwasserkirche -- 2020 -- 6475.jpg" },
  { city:"Münster", label:"Erbdrostenhof – Tor (2022)", file:"Münster, Erbdrostenhof, Tor -- 2022 -- 0281.jpg" },
  { city:"Münster", label:"LWL-Museum – Eingang (2022)", file:"Münster, LWL-Museum für Kunst und Kultur -- 2022 -- 0133-7.jpg" },
  { city:"Münster", label:"Botanischer Garten – Teich (2021)", file:"Münster, Botanischer Garten -- 2021 -- 0745.jpg" },
  { city:"Münster", label:"Botanischer Garten – Kanadagans (2021)", file:"Münster, Botanischer Garten, Kanadagans -- 2021 -- 7291.jpg" },
  { city:"Münster", label:"Botanischer Garten – Skulptur (2021)", file:"Münster, Botanischer Garten, Skulptur \"Denke laessig\" -- 2021 -- 7283.jpg" },
  { city:"Münster", label:"LWL – »Silberne Frequenz« (2022)", file:"Münster, LWL-Museum für Kunst und Kultur, Lichtkunstwerk \"Silberne Frequenz\" -- 2022 -- 4259.jpg" },
  { city:"Münster", label:"Hafen (2015)", file:"Münster, Hafen -- 2015 -- 5830.jpg" },
  { city:"Münster", label:"Alter Hafenkran (2015)", file:"Münster, Alter Kran im Hafen -- 2015 -- 5848.jpg" },
  { city:"Münster", label:"Hafen (2017)", file:"Münster, Hafen -- 2017 -- 1814.jpg" },
  { city:"Münster", label:"Promenade – Wasserfall (2017)", file:"Münster, Promenade, Wasserfall -- 2017 -- 1925.jpg" },
  { city:"Münster", label:"Promenade (2006) A", file:"Muenster_Promenade_6457.jpg" },
  { city:"Münster", label:"Promenade (2006) B", file:"Muenster_Promenade_5932.jpg" },
  { city:"Münster", label:"Promenade (2006) C", file:"Muenster_Promenade_5926.jpg" },
  { city:"Münster", label:"Allwetterzoo (2014)", file:"Münster, Allwetterzoo -- 2014 -- 8244.jpg" },
  { city:"Münster", label:"Allwetterzoo – Hippomaxx (2006)", file:"Allwetterzoo_Muenster_Hippomax_3239.jpg" },
  { city:"Münster", label:"Allwetterzoo – Allwettergang (2006)", file:"Allwetterzoo_Muenster_Allwettergang_3282.jpg" },
  { city:"Münster", label:"Friedenssaal (2023)", file:"20230507_Friedenssaal_Münster_(06109).jpg" },
  { city:"Münster", label:"St.-Lamberti – Himmelsleiter (2022)", file:"Münster, St.-Lamberti-Kirche, Himmelsleiter -- 2022 -- 5147-51.jpg" },
  { city:"Münster", label:"St.-Lamberti – Käfige (2022)", file:"Münster, St.-Lamberti-Kirche, Käfige -- 2022 -- 0062.jpg" },
  { city:"Münster", label:"Historisches Rathaus (2022)", file:"Münster, historisches Rathaus, Friedensdemonstration -- 2022 -- 0214.jpg" },
  { city:"Telgte", label:"Clemenskirche & Gnadenkapelle (2014)", file:"Telgte, Clemenskirche und Gnadenkapelle -- 2014 -- 8455.jpg" },
  { city:"Telgte", label:"Wallfahrtskapelle (2008)", file:"Telgte._Wallfahrtskapelle_(16110323572).jpg" },
  { city:"Telgte", label:"Bahnhof Telgte (2008)", file:"Bahnhof Telgte (16111649591).jpg" },
  { city:"Telgte", label:"Clemenskirche (2008)", file:"Telgte. Clemenskirche (16110288572).jpg" },
  { city:"Telgte", label:"Haus Langen (2018) – 1", file:"WLM-DE-NW-2018-Telgte-Westbevern-Haus Langen-3289.jpg" },
  { city:"Telgte", label:"Haus Langen (2018) – 2", file:"WLM-DE-NW-2018-Telgte-Westbevern-Haus Langen-3288.jpg" },
  { city:"Telgte", label:"Haus Langen (2018) – 3", file:"WLM-DE-NW-2018-Telgte-Westbevern-Haus Langen-3290.jpg" },
  { city:"Telgte", label:"Haus Langen – Detail (2005)", file:"XN Haus Langen 01.jpg" },
  { city:"Telgte", label:"Nepomukstatue an der Emsbrücke (2022)", file:"Telgte - Nepomukstatue an der Emsbrücke.jpg" },
  { city:"Telgte", label:"Ems & B64 (2014)", file:"Telgte, Ems und Bundesstraße 64 -- 2014 -- 8465.jpg" },
];

function createDeck(pairCount){const maxPairs=Math.min(pairCount,IMAGE_POOL.length);const chosen=sample(IMAGE_POOL,maxPairs);const cards=[];chosen.forEach((img,idx)=>{const pairId=`${img.city}-${img.file}-${idx}`;const base={pairId,img};cards.push({...base,uid:`${pairId}-A`});cards.push({...base,uid:`${pairId}-B`});});return shuffle(cards);}
function gridConfig(totalCards){const cols= Math.min(Math.max(Math.ceil(Math.sqrt(totalCards*1.2)),4),12); let min; if(totalCards<=20)min=136; else if(totalCards<=28)min=118; else if(totalCards<=36)min=104; else if(totalCards<=44)min=92; else if(totalCards<=52)min=84; else min=72; const gapPx= totalCards>=54?6: totalCards>=40?8:12; return {cols,min,gapPx};}
function usePreloadImages(cards){useEffect(()=>{cards.map((c)=>FILEPATH(c.img.file)).forEach((src)=>{const image=new Image();image.src=src;});},[cards]);}
function KidBackground(){const style={backgroundImage:["radial-gradient(1200px 800px at 10% 10%, rgba(255, 210, 240, 0.35), transparent 60%)","radial-gradient(900px 700px at 90% 20%, rgba(190, 230, 255, 0.35), transparent 60%)","radial-gradient(1000px 700px at 30% 90%, rgba(220, 255, 210, 0.35), transparent 60%)","radial-gradient(800px 600px at 80% 80%, rgba(255, 245, 200, 0.35), transparent 60%)"].join(", ")};return <div aria-hidden className="pointer-events-none absolute inset-0" style={style}/>}

function Card({card,flipped,matched,onClick,wild,dealDelay}){const seed=hashStr(card.uid);const rot= wild? randRange(seed,-4.2,4.2):0; const tx= wild? randRange(seed^0x9e37,-5,5):0; const ty= wild? randRange(seed^0xB5297A4D,-5,5):0; return (
  <motion.div layout initial={{opacity:0,scale:0.8,y:-24,rotate:rot*2}} animate={{opacity:1,scale:1,y:0,rotate:rot}} transition={{type:'spring',stiffness:220,damping:22,delay:dealDelay}} style={{transformOrigin:'50% 50%'}}>
    <button className="relative block aspect-[4/5] w-full select-none rounded-2xl focus:outline-none [perspective:900px]" onClick={onClick} disabled={matched||flipped} style={{transform:`translate(${tx}px, ${ty}px) rotate(${wild?rot:0}deg)`}} aria-label={flipped?`${card.img.label} – ${card.img.city}`:'Karte verdeckt'}>
      <div className={`absolute inset-0 rounded-2xl transition-transform duration-500 [transform-style:preserve-3d] ${flipped||matched?"[transform:rotateY(180deg)]":""}`}>
        <div className="absolute inset-0 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-100 to-slate-200 [backface-visibility:hidden] flex items-center justify-center"><div className="h-10 w-10 rounded-full bg-white/70 shadow-inner"/></div>
        <div className="absolute inset-0 rounded-2xl overflow-hidden [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <img src={FILEPATH(card.img.file)} alt={`${card.img.label} (${card.img.city})`} className="h-full w-full object-cover"/>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-2 text-[10px] md:text-xs text-white"><div className="font-medium leading-tight line-clamp-2">{card.img.label}</div><div className="opacity-80">{card.img.city}</div></div>
          {matched&&<div className="absolute inset-0 rounded-2xl ring-4 ring-emerald-500/70 pointer-events-none"/>}
        </div>
      </div>
    </button>
  </motion.div>
)}

function RewardOverlay({show}){return(<AnimatePresence>{show&&(<motion.div className="fixed inset-0 z-[60] pointer-events-none flex items-center justify-center" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
  <motion.div className="rounded-3xl bg-white/85 backdrop-blur px-6 py-3 shadow-xl border border-emerald-200 flex items-center gap-2" initial={{scale:0.7,rotate:-6}} animate={{scale:[0.7,1.1,1],rotate:0}} transition={{duration:0.6,type:'spring',stiffness:240,damping:14}}>
    <Sparkles className="h-5 w-5 text-emerald-600"/><span className="text-emerald-700 font-semibold">Treffer! Super gemacht!</span>
  </motion.div>
  {Array.from({length:14}).map((_,i)=>(<motion.div key={i} className="absolute" initial={{y:0,opacity:0,x:(i-7)*24}} animate={{y:[0,-40-(i%5)*12,-70-(i%3)*18],opacity:[0,1,0]}} transition={{duration:0.9,delay:0.05*(i%7)}} style={{top:'55%',left:'50%'}}><span style={{fontSize:18}}>{i%3===0?'✨':i%3===1?'⭐️':'🎉'}</span></motion.div>))}
</motion.div>)}</AnimatePresence>)}

function SetupScreen({onStart}){const [pairs,setPairs]=useState(12);const [p1,setP1]=useState('Spieler 1');const [p2,setP2]=useState('Spieler 2');const [wild,setWild]=useState(true);const [dealAnim,setDealAnim]=useState(true);
  return(<div className="relative min-h-screen w-full text-slate-800 bg-gradient-to-br from-pink-50 via-white to-sky-50"><KidBackground/><div className="relative mx-auto max-w-5xl p-6 md:p-10"><header className="mb-8 flex items-center justify-between"><h1 className="text-3xl md:text-4xl font-extrabold tracking-tight flex items-center gap-2"><Sparkles className="h-7 w-7 text-emerald-600"/> Memory – Münster & Telgte</h1><div className="hidden md:flex items-center gap-2 text-slate-500"><Users className="h-5 w-5"/> Zwei Spieler</div></header>
  <div className="grid gap-6 md:grid-cols-2"><div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h2 className="mb-4 text-xl font-semibold">Spielparameter</h2><label className="block text-sm font-medium text-slate-700 mb-2">Anzahl der Paare: <span className="font-semibold">{pairs}</span> <span className="text-xs text-slate-500">(5–30)</span></label><input type="range" min={5} max={30} step={1} value={pairs} onChange={(e)=>setPairs(Number(e.target.value))} className="w-full"/>
  <div className="mt-4 flex items-center gap-2"><input id="wild" type="checkbox" className="h-4 w-4" checked={wild} onChange={(e)=>setWild(e.target.checked)} /><label htmlFor="wild" className="text-sm">Wilde Auslage (leicht gedrehte/verschobene Karten)</label></div>
  <div className="mt-2 flex items-center gap-2"><input id="deal" type="checkbox" className="h-4 w-4" checked={dealAnim} onChange={(e)=>setDealAnim(e.target.checked)} /><label htmlFor="deal" className="text-sm">Austeil-Animation beim Start</label></div>
  <p className="mt-2 text-xs text-slate-500">Bei vielen Paaren werden die Karten automatisch kleiner skaliert.</p></div>
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h2 className="mb-4 text-xl font-semibold">Spieler*innen</h2><div className="grid gap-4"><div><label className="block text-sm font-medium mb-1" htmlFor="p1">Name Spieler*in 1</label><input id="p1" value={p1} onChange={(e)=>setP1(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2"/></div><div><label className="block text-sm font-medium mb-1" htmlFor="p2">Name Spieler*in 2</label><input id="p2" value={p2} onChange={(e)=>setP2(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2"/></div></div></div></div>
  <div className="mt-8 flex flex-wrap gap-3"><button onClick={()=>onStart({p1:p1.trim()||'Spieler 1',p2:p2.trim()||'Spieler 2',pairs:Math.min(pairs,30),wild,dealAnim})} className="rounded-2xl bg-emerald-600 px-6 py-3 text-white font-semibold shadow hover:bg-emerald-700 active:scale-[0.99]">Spiel starten</button><a href="#credits" className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 px-4 py-3 text-slate-700 hover:bg-slate-50"><Info className="h-5 w-5"/> Bildquellen (Credits)</a></div>
  <div id="credits" className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h3 className="text-lg font-semibold mb-2">Bildquellen & Lizenzen</h3><p className="text-sm text-slate-600">Alle Motive stammen aus <a className="underline" href="https://commons.wikimedia.org/" target="_blank" rel="noreferrer">Wikimedia Commons</a>. Lizenzen/Urheber*innen siehe jeweilige Dateiseite. Laden via <code>Special:FilePath</code>.</p></div>
</div></div>)}

function GameScreen({config,onRestart}){const MATCH_DELAY=600; const MISMATCH_DELAY=2200; const REWARD_DURATION=1000; const {p1,p2,pairs,wild,dealAnim}=config; const [deck,setDeck]=useState(()=>createDeck(pairs)); const [flipped,setFlipped]=useState([]); const [matched,setMatched]=useState(new Set()); const [turn,setTurn]=useState(0); const [scores,setScores]=useState([0,0]); const [moves,setMoves]=useState(0); const [locked,setLocked]=useState(false); const [finished,setFinished]=useState(false); const [reward,setReward]=useState(false); usePreloadImages(deck); const cfg=useMemo(()=>gridConfig(deck.length),[deck.length]); useEffect(()=>{if(matched.size===deck.length) setFinished(true);},[matched,deck.length]);
  function handleFlip(card){ if(locked||matched.has(card.uid)||flipped.includes(card.uid)) return; const now=[...flipped,card.uid]; setFlipped(now); if(now.length===2){ setLocked(true); setMoves((m)=>m+1); const [aUid,bUid]=now; const a=deck.find((c)=>c.uid===aUid); const b=deck.find((c)=>c.uid===bUid); if(a&&b&&a.pairId===b.pairId){ setReward(true); setTimeout(()=>setReward(false),REWARD_DURATION); setTimeout(()=>{ setMatched((prev)=> new Set([...prev,a.uid,b.uid])); setScores((s)=>{const copy=s.slice(); copy[turn]+=1; return copy;}); setFlipped([]); setLocked(false); },MATCH_DELAY);} else { setTimeout(()=>{ setFlipped([]); setTurn((t)=> (t===0?1:0)); setLocked(false); },MISMATCH_DELAY);} }}
  function resetSameConfig(){ setDeck(createDeck(pairs)); setFlipped([]); setMatched(new Set()); setTurn(0); setScores([0,0]); setMoves(0); setFinished(false); setReward(false);} const delays=useMemo(()=>{const base=deck.map((c,i)=>({uid:c.uid,i})); base.sort((a,b)=> (hashStr(a.uid)%997)-(hashStr(b.uid)%997)); const map=new Map(); base.forEach((e,idx)=> map.set(e.uid,idx)); const maxDelay= dealAnim?0.9:0; return deck.map((c)=> (maxDelay*(map.get(c.uid)??0))/Math.max(1,deck.length-1));},[deck,dealAnim]);
  return(<div className="relative min-h-screen w-full text-slate-800 bg-gradient-to-br from-pink-50 via-white to-sky-50"><KidBackground/><div className="relative mx-auto max-w-7xl p-4 md:p-8"><div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between"><h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Memory – Münster & Telgte</h2><div className="flex flex-wrap gap-2"><button onClick={resetSameConfig} className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 py-2 shadow-sm hover:bg-slate-50"><RotateCcw className="h-5 w-5"/>Neues Spiel</button><button onClick={onRestart} className="inline-flex items-center gap-2 rounded-2xl border border-transparent bg-emerald-600 px-4 py-2 text-white shadow hover:bg-emerald-700">Einstellungen ändern</button></div></div>
  <div className="mb-4 grid gap-3 md:grid-cols-3"><div className={`rounded-2xl border ${turn===0?"border-emerald-400":"border-slate-200"} bg-white p-4 shadow-sm`}><div className="text-sm text-slate-500">Spieler*in 1</div><div className="flex items-baseline gap-3"><div className="text-xl font-semibold truncate">{p1}</div><div className="text-2xl font-extrabold">{scores[0]}</div></div>{turn===0&&<div className="mt-1 text-xs text-emerald-600">Am Zug</div>}</div>
  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"><div className="text-sm text-slate-500">Spielstand</div><div className="flex items-baseline gap-6 text-slate-700 mt-1"><div><span className="text-xs">Paare:</span> <span className="font-semibold">{matched.size/2}</span> / {deck.length/2}</div><div><span className="text-xs">Züge:</span> <span className="font-semibold">{moves}</span></div><div className="hidden md:block"><span className="text-xs">Layout:</span> <span className="font-semibold">{cfg.cols}×…</span></div></div></div>
  <div className={`rounded-2xl border ${turn===1?"border-emerald-400":"border-slate-200"} bg-white p-4 shadow-sm`}><div className="text-sm text-slate-500">Spieler*in 2</div><div className="flex items-baseline gap-3"><div className="text-xl font-semibold truncate">{p2}</div><div className="text-2xl font-extrabold">{scores[1]}</div></div>{turn===1&&<div className="mt-1 text-xs text-emerald-600">Am Zug</div>}</div></div>
  <div className="rounded-2xl border border-slate-200 bg-white/90 backdrop-blur p-3 shadow-sm"><div className="grid" style={{gridTemplateColumns:`repeat(${cfg.cols}, minmax(${cfg.min}px, 1fr))`,gap:`${cfg.gapPx}px`}}>{deck.map((card,idx)=>(<Card key={card.uid} card={card} flipped={flipped.includes(card.uid)||matched.has(card.uid)} matched={matched.has(card.uid)} onClick={()=>{ if(locked||flipped.length===2) return; handleFlip(card); }} wild={wild} dealDelay={delays[idx]||0}/>))}</div></div>
  {finished&&(<div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-6"><div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"><div className="mb-3 flex items-center gap-2 text-emerald-700"><Trophy className="h-6 w-6"/><h3 className="text-xl font-bold">Spiel beendet</h3></div><p className="text-slate-700 mb-4">{scores[0]===scores[1]?"Unentschieden – starke Leistung!": scores[0]>scores[1]?`${p1} gewinnt mit ${scores[0]} zu ${scores[1]}!`:`${p2} gewinnt mit ${scores[1]} zu ${scores[0]}!`}</p><div className="flex flex-wrap gap-2"><button onClick={resetSameConfig} className="rounded-2xl bg-emerald-600 px-4 py-2 text-white font-semibold shadow hover:bg-emerald-700">Noch einmal spielen</button><button onClick={onRestart} className="rounded-2xl border border-slate-300 px-4 py-2 font-semibold hover:bg-slate-50">Einstellungen ändern</button></div></div></div>)}
  <RewardOverlay show={reward}/>
  <div className="mt-6 text-center text-xs text-slate-500">Bildmotive: Wikimedia Commons (Details auf den jeweiligen Dateiseiten). Privatgebrauch; Attribution gemäß Commons.</div>
</div></div>) }

export default function MemoryApp(){ const [config,setConfig]=useState(null); return config? (<GameScreen config={config} onRestart={()=>setConfig(null)}/>):(<SetupScreen onStart={setConfig}/>); }