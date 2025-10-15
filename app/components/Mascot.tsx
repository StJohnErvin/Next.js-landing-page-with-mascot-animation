
'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from './providers';

const STANDING = "https://file.notion.so/f/f/fbe9718f-d248-41ef-8d9a-ef5652754668/51341639-0942-4641-a442-3fc0427278e2/Standing.svg?table=block&id=28b2e899-6a13-8040-b9b0-d8e6029071d2&spaceId=fbe9718f-d248-41ef-8d9a-ef5652754668&expirationTimestamp=1760551200000&signature=xogoPwT-BOm5piyMQT9dSIn3KvVGAsGaLvYff6GrV6g&downloadName=Standing.svg";
const TONGUE = "https://file.notion.so/f/f/fbe9718f-d248-41ef-8d9a-ef5652754668/6a6f7ccd-806d-41c5-ba86-afe735ad24a2/Standing_with_tongue_out.svg?table=block&id=28b2e899-6a13-8087-882d-f44bf9fd7ac2&spaceId=fbe9718f-d248-41ef-8d9a-ef5652754668&expirationTimestamp=1760551200000&signature=jrYgFmmfr8PSPDL1kcX3LxDA-f3o45dcKeE606oaB0s&downloadName=Standing+with+tongue+out.svg";
const SIT = "https://file.notion.so/f/f/fbe9718f-d248-41ef-8d9a-ef5652754668/b6fb1135-be24-44ed-b90f-97bd59db1f1c/Sitting.svg?table=block&id=28b2e899-6a13-80fb-9bee-cc6401c490d3&spaceId=fbe9718f-d248-41ef-8d9a-ef5652754668&expirationTimestamp=1760551200000&signature=kAinM9eiKVMXVEGEyWvytZNW1YI0YSAhhp77m1gtLNI&downloadName=Sitting.svg";
const SIT_TONGUE = "https://file.notion.so/f/f/fbe9718f-d248-41ef-8d9a-ef5652754668/393764b2-9b81-47d8-9da6-aac36c682fa3/Sitting_with_tongue_out.svg?table=block&id=28b2e899-6a13-8097-8174-dec9cf33e403&spaceId=fbe9718f-d248-41ef-8d9a-ef5652754668&expirationTimestamp=1760551200000&signature=KhdcAxsL4JezzbgmU-vAqXeCyF_rZgfy2GL9Xr14QLo&downloadName=Sitting+with+tongue+out.svg";

export default function Mascot({ ok, isTyping, isValid, isHovering }:{ ok:boolean; isTyping:boolean; isValid:boolean; isHovering:boolean; }){
  const { wink } = useTheme();
  const [blink, setBlink] = useState(false);
  const [phase, setPhase] = useState<'idle'|'treat'|'catch'|'wag'|'sit'>(ok ? 'sit' : 'idle');

  useEffect(()=>{ if(wink>0){ setBlink(true); const t=setTimeout(()=>setBlink(false),220); return ()=>clearTimeout(t);} },[wink]);

  useEffect(()=>{
    if(ok){
      setPhase('treat');
      const t1=setTimeout(()=>setPhase('catch'),650);
      const t2=setTimeout(()=>setPhase('wag'),1250);
      const t3=setTimeout(()=>setPhase('sit'),2350);
      return ()=>{ clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
    } else setPhase('idle');
  },[ok]);

  const headTilt = isTyping ? 6 : 0;

  return (
    <div className="mascot-wrap">
      <div className="bg-blur" />
      {phase==='idle' && (
        <motion.img key="idle" src={STANDING} alt="Dog idle"
          initial={{ opacity:0, y:12, scale:.98 }}
          animate={{ opacity:1, y:[0,-2,0], rotate:[-headTilt, headTilt, -headTilt, 0], scale:1 }}
          transition={{ duration:2.4, repeat: Infinity, ease:'easeInOut' }}
          style={{ width: 340, height: 'auto' }} />
      )}
      {phase==='treat' && (<>
        <motion.img key="stand" src={STANDING} alt="Dog standing" initial={{ opacity:0 }} animate={{ opacity:1 }} style={{ width:340, position:'absolute' }} />
        <motion.div initial={{ x:-240,y:-120,rotate:-25,scale:.8,opacity:0 }} animate={{ x:-18,y:-12,rotate:0,scale:1,opacity:1 }}
          transition={{ duration:.65, ease:[0.22,1,0.36,1] }} style={{ position:'absolute' }}>
          <svg width="72" height="72" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
            <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FFD08A"/><stop offset="100%" stopColor="#F4A261"/></linearGradient></defs>
            <circle cx="32" cy="32" r="20" fill="url(#g)"/><circle cx="24" cy="26" r="5" fill="#fff" opacity=".9"/>
          </svg>
        </motion.div>
      </>)}
      {phase==='catch' && (
        <motion.img key="tongue" src={TONGUE} alt="Dog tongue" initial={{ opacity:0, scale:.98 }} animate={{ opacity:1, scale:1 }} transition={{ duration:.25 }} style={{ width:340, position:'absolute' }} />
      )}
      {phase==='wag' && (<>
        <motion.img key="tongue2" src={TONGUE} alt="Dog wagging" initial={{ opacity:0 }} animate={{ opacity:1 }} style={{ width:340, position:'absolute' }} />
        <motion.div style={{ position:'absolute', width:60, height:120, right:190, top:160, transformOrigin:'left center' }}
          initial={{ rotate:-18 }} animate={{ rotate:[-18,18,-18,18,-10,10,0] }} transition={{ duration:1.2, times:[0,.2,.4,.6,.75,.9,1] }}>
          <svg width="60" height="120" viewBox="0 0 40 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2 78 C 8 60, 24 40, 38 2" stroke="#6C584C" strokeWidth="10" strokeLinecap="round" fill="none"/>
          </svg>
        </motion.div>
      </>)}
      {phase==='sit' && (
        <motion.img key="sit" src={SIT} alt="Dog sitting" initial={{ opacity:0, y:10, scale:.98 }} animate={{ opacity:1, y:0, scale:1 }} transition={{ duration:.4 }} style={{ width:340, position:'absolute' }} />
      )}
      {blink && (
        <motion.svg initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} transition={{ duration:.12 }}
          width="140" height="70" viewBox="0 0 140 70" style={{ position:'absolute', left:90, top:82 }}>
          <path d="M10 30 Q 30 45 50 30" stroke="#222" strokeWidth="6" strokeLinecap="round" fill="none"/>
          <circle cx="90" cy="30" r="10" fill="#222"/>
        </motion.svg>
      )}
      {isHovering && (
        <motion.div initial={{ opacity:0, scale:.9 }} animate={{ opacity:[0,.7,0], scale:[.9,1.1,1] }} transition={{ duration:1.0, repeat: Infinity, repeatDelay:.6 }}
          style={{ position:'absolute', width:240, height:240, borderRadius:9999, background:'radial-gradient(circle, rgba(88,204,2,.15), rgba(88,204,2,0))' }} />
      )}
    </div>
  );
}
