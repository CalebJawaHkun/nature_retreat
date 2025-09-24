import { Button, Output, ClickScreen } from "./Subcomps"
import { useEffect } from "react"
import useSFXBGContext from "../Contexts/SFXBGContext"
import useGlobalContext from "../Contexts/GlobalContext"
import '../styles/Meditation.css'


export default function Meditation() {
    
    const { playing, setPlay, changePlaylist, resetSong, SFXFuncs } = useSFXBGContext()
    const {setIndex, pageIndex, setTS, setBMVisibility} = useGlobalContext()
    useEffect(() => {
        setTS(pageIndex)
    }, [])
    

    const PR = () => setPlay(pre => { SFXFuncs.Pause(); return !pre})
    const Quit = E => {
        // stop propagation to cancel song stop of med-container
        E.stopPropagation()
        resetSong()
        setPlay(false)
        setIndex(2)
        SFXFuncs.Cancel()
        setBMVisibility(true)
        changePlaylist(2)
    }

    useEffect(() => {
        changePlaylist(0)
    }, [])

    return (
        <ClickScreen addedclass="addedmed" cb={PR}>
            <Output txt={`Tap Screen to: ${playing ? 'Pause' : 'Resume'}`}/>
            <br/>
            <Button txt="Quit" cb={Quit}/>
        </ClickScreen>
    )
}