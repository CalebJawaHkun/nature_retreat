import { useRef, useMemo, useReducer, useEffect } from "react"
import useGlobalContext from "../Contexts/GlobalContext"
import useSFXBGContext from "../Contexts/SFXBGContext"
import TutorialBox from "../Components/Stepper"
import BreakMessage from "../Components/BreakMessage"
import '../styles/CustomRouter.css'

export default function CustomRouter() {

    const {playing, changePlaylist} = useSFXBGContext()

    const {pageComps, pageIndex, isInGamePlay, tutorialsShown } = useGlobalContext()
    const [alt, setAlt] = useReducer(pre => !pre, true)
    const totalVideos = useMemo(() => 7, [])
    const showStepper = useMemo(() => pageIndex>2 && !tutorialsShown.includes(pageIndex), [pageIndex])
    

    const v1 = useRef(null)
    const v2 = useRef(null)

    const IniVid = (v, src) => {
        v.src = `/assets/BGLive/BGL${src}.mp4`
        v.load()
        v.play().catch(() => {})
    }

    const getActPkeys = i => i===3 ? 'meditation':i===4 ? 'breath':'note'

    // Initilziing the bg vids
    useEffect(() => {
        function getTwoDigits(length) {
    
            let first;
            do {
                first = Math.floor(Math.random() * length)
            } while (first == 0)
    
            let second;
            do {
                second = Math.floor(Math.random() * length);
            } while (second === first || second === 0);
    
            return [first, second];
        }
    
        if(!playing) changePlaylist(2)
        const [one, two] = getTwoDigits(totalVideos + 1)
        IniVid(v1.current, one)
        IniVid(v2.current, two)
    }, [])

    // BG transition logic
    useEffect(() => {

        // set alt is the main trigger to switch it up.
        setAlt()
        function firstDigit(str) {
            for (let char of str) {
                if (/[0-9]/.test(char)) {
                    return Number(char);
                }
            }
            return null; // no digit found
        }
        
        function getNewSrc(prev) {
            let toReturn;
            do {
                toReturn = Math.floor(Math.random() * totalVideos + 1);
            } while (prev.includes(toReturn) || toReturn === 0);

            return toReturn;
        }

        const previousSrcs = [firstDigit(v1.current.src), firstDigit(v2.current.src)]
        const toBeInjected = alt ? v1.current : v2.current

        IniVid(toBeInjected, getNewSrc(previousSrcs))

        // console.log(`Is In Gameplay: ${isInGamePlay}`)
        pageIndex > 2 && console.log(`Stepper is Shown for Index: ${pageIndex}: ${showStepper}`)
        // pageIndex>2 && console.log(`Condition is ${!stepperShown(pageIndex) ? 'Met.':'Not Met.'}`)
    }, [pageIndex])

    const Comp = pageComps[pageIndex]
    const common = {
        autoPlay: true, mute: true, loop: true, playsInline: true, preload: 'auto'
    }

    return (
        <>
            <div 
            className="bg-con"
            style={{display: `${!isInGamePlay ? 'block':'none'}`}}>
                <video ref={v1} className={`bgvid ${alt ? 'hidden' : ''}`} {...common}/>
                <video ref={v2} className={`bgvid ${alt ? '' : 'hidden'}`} {...common}/>
            </div>
            <Comp myIndex={pageIndex}/>
            { showStepper && <TutorialBox pkey={getActPkeys(pageIndex)}/> }
            { isInGamePlay && <BreakMessage/> }
            
        </>
    )
    
}