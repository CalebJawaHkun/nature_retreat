import { motion } from "framer-motion";
import { useReducer, useState, useEffect } from "react";
import { ClickScreen, Return, Output, Button } from "../../dev/Components/Subcomps";
import useGlobalContext from "../Contexts/GlobalContext";
import useSFXBGContext from "../Contexts/SFXBGContext";
import '../styles/Breath.css'


export default function Breath() {

    const {SFXFuncs} = useSFXBGContext()
    const {setIndex, pageIndex, setTS, setBMVisibility} = useGlobalContext()

    const ps = [4, 7, 8]
    const [p, nextP] = useReducer((pre, action) => (action==='reset') ? 0:(pre + 1)%ps.length, 0)
    const [timer, tick] = useReducer((pre, action) => (action==='reset') ? 1:pre + 1, 1)
    const [ticktock, setTT] = useState(undefined)
    const [playing, PR] = useReducer((pre, action) => {
        SFXFuncs.Pause()
        return (typeof action === 'boolean') ? action:!pre
    }, false)

    useEffect(() => {
        setTS(pageIndex)
    }, [])

    const [isIni, setIsIni] = useState(true)
    useEffect(() => {
        playing ? setTT(setInterval(tick, 1000)):clearInterval(ticktock)
    }, [playing])

    useEffect(() => {
        if(timer===ps[p]+1) {
            tick('reset')
            nextP()
        }
    }, [timer])  
    
    const restart = E => {
        E.stopPropagation()
        setIsIni(true)
        nextP('reset')
        PR(false)
        tick('reset')  
        SFXFuncs.Click()
    }
    const Quit = () => {
        SFXFuncs.Cancel()
        setIndex(2)
        setBMVisibility(true)
    }

    const MAX = 1.5
    const progress = Math.min(1, (timer - 1) / ps[p])
    const scaleTarget = 
        p===0 ? 1+(MAX-1)*progress:p===1 ? MAX:1+(MAX-1)*(1-progress)
    const phaseLabel = ['Breath In (4s)', 'Hold It.. (7s)', 'Now Exhale (8s)'][p]

    const isHold = p === 1
    const animateObj = {
        scale: scaleTarget,
        boxShadow: isHold && playing
        ? [
            "0 0 8px rgba(18, 74, 158, 0.45)",
            "0 0 22px rgba(2, 0, 107, 0.9)",
            "0 0 8px rgba(109, 6, 226, 0.81)",
            ]
        : "0 10px 30px rgba(3,7,18,0.08)",
    };
    const transitionObj = {
      scale: { duration: 1, ease: "linear" }, // smooth step per second
      boxShadow: isHold && playing ? { duration: 1.4, repeat: Infinity, ease: "easeInOut" } : { duration: 0.5, ease: "easeInOut" },
    };

    return (
      <ClickScreen 
        cb={() => {
            if(isIni) setIsIni(false)
            PR()
        }}
        addedclass="breath-con">
          <Return className="breath-return" cb={Quit}/>
          <h3> Follow along with the Circle Movement~ </h3>
          {!isIni && <h4> For: {timer}s </h4>}
          <motion.div
            className="circle"
            animate={animateObj}      
            transition={transitionObj}      
          >      
              <span style={{fontWeight: 700, color: 'inherit'}}> {phaseLabel} </span>
          </motion.div>
            
          <Output txt={'Tap Screen To: ' +(isIni ? 'Start':playing ? "Pause":"Resume")}/>
          {!isIni && !playing && <Button cb={restart} txt="Restart"/>}
      </ClickScreen>
    )
}