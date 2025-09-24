import { useState, useEffect, useMemo } from "react";
import CustomCursor from "./Cursor";
import Animator from "../../dev/Components/Animator";
import { rightctrl, leftctrl } from "../../assets/Uicomp/Uicomp-barrel";
import { ToHome } from "./Subcomps";
import { road } from "../../assets/Uicomp/Uicomp-barrel";
import SecretComp from "./Secret";
import useGlobalContext from "../Contexts/GlobalContext";
import useSFXBGContext from "../Contexts/SFXBGContext";
import '../styles/GamePlay.css'

function randomPastel() {
  const hue = Math.floor(Math.random() * 360);   // random hue
  const saturation = 70 + Math.random() * 20;    // 70–90%
  const lightness = 75 + Math.random() * 10;     // 75–85%
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
}

function getThreePositions(screenWidth) {
  const positions = [];

  while (positions.length < 3) {
    const candidate = Math.floor(Math.random() * (screenWidth - 150)) + 200;
    // range: [150, screenWidth - 150]

    if (positions.every(p => Math.abs(p - candidate) >= 300)) {
      positions.push(candidate);
    }
  }

  return positions.sort((a, b) => a - b);
}

function shuffle(array) {
  let arr = [...array]; // copy so original isn’t mutated
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)); // random index
    [arr[i], arr[j]] = [arr[j], arr[i]]; // swap
  }
  return arr;
}

export default function GamePlay() {
    const [direction, setDirection] = useState(0) // -1 left, 0 idle, 1 right
    const [position, setPosition] = useState(0)
    const [holding, setHolding] = useState(false)
    const {selectedChar, setIndex, setSelectedChar } = useGlobalContext()

    const {SFXFuncs} = useSFXBGContext()

    // { x, to, myColor }, to: { actName, index }

    const Return = () => {
        setSelectedChar('')
        SFXFuncs.Menu()
        setIndex(0)
    }
    
    const theSecretLocs = useMemo(() => {
        const threePos = getThreePositions(1920)
        const to = (actName, index) => ({actName, index})
        let tos = [to('Meditation', 3), to('Notebook', 5), to('Breathing Exercise', 4)]
        tos = shuffle(tos)
        // console.log('The Three pos: ', threePos)

        return threePos.map((x, k) => ({x, to: tos[k], myColor: randomPastel()}))
    }, []) 

    const boxWidth = 150
    const speed = 4

    const [pos, setPos] = useState({ x: 0, y: 0 });
    const trackPos = (e) => setPos({ x: e.clientX, y: e.clientY })
    const liveDir = useMemo(() => {
        const boxCenter = position+boxWidth/2
        return (pos.x<boxCenter) ? -1:(pos.x>boxCenter) ? 1:0
    }, [pos]) 

    useEffect(() => {
        let frame 
        const move = () => {
            setPosition(prev => {
                const maxX = window.innerWidth - boxWidth
                let next = prev+direction*speed

                if(next<0) next = 0
                if(next>maxX) next = maxX

                return next
            })

            frame = requestAnimationFrame(move)
        }
        if(direction !== 0) 
            frame = requestAnimationFrame(move)

        return () => cancelAnimationFrame(frame)
    }, [direction])

    const updateDirection = clientX => {
        if(!holding) return setDirection(0)

        const boxCenter = position+boxWidth/2
        setDirection((clientX<boxCenter) ? -1:(clientX>boxCenter) ? 1:0)
    }

    const mouseDownExe = E => {
        updateDirection(E.clientX)
        setHolding(true)
    }

    const mouseMoveExe = E => {
        holding && updateDirection(E.clientX)
        trackPos(E)
    }

    const mouseUpExe = () => {
        setHolding(false)
        setDirection(0)
    }

    return (
        <div style={{
            cursor: 'none',
            backgroundImage: `url('${road}')`
        }}
        className='gameplay-box'
        onMouseDown={mouseDownExe}
        onMouseMove={mouseMoveExe}
        onMouseUp={mouseUpExe}>
            <ToHome cb={Return} className='ReturnBtn'/>
            {theSecretLocs && theSecretLocs.map(meta => 
                <SecretComp {...meta} position={position}/>
            )}
            <CustomCursor pos={pos} src={liveDir<0? leftctrl:rightctrl} holding={holding}/>
            <Animator name={selectedChar} 
            walk={holding} style={{
                width: boxWidth,
                left: position,
                transform: `rotateY(${direction<0 ? 180:0}deg)`,
            }}
            className="gameplay-char"/>
        </div>
    )
}