import { createContext, useContext, useMemo, useState, useRef } from "react";
import { Cancel, Click, Menu, ObjPlaced, PageFlip, Pause, Pop, Scroll, Select } from "../../assets/SFX/SfxBarrel";
import { Howl } from "howler";
import ReactHowler from "react-howler";
import BGSongList from '../../assets/CompDat/BGSongs.json'

// 1. Craetion
const SFXBGContext = createContext()

// 2. Provision
export function SFXBGContextProvider({children}) {

    const vol = useMemo(() => 1, [])

    // SFX
    const SFXes = useMemo(() => [
        ['Cancel', Cancel], ['Click', Click], ['Menu', Menu], ['ObjPlaced', ObjPlaced], 
        ['PageFlip', PageFlip], ['Pause', Pause], ['Pop', Pop], ['Scroll', Scroll], ['Select', Select]
    ], [])

    // SFFuncs structure : { Cancel: () => new Howl[...].play(), ... }
    const SFXFuncs = useMemo(() => {
        const converted = SFXes.map(
            ([fn_name, path]) => 
                [fn_name, () => new Howl({src:[path], volume: vol}).play()]
        )
        return Object.fromEntries(converted)
    }, [SFXes])


    // BG Songs
    const [playing, setPlay] = useState(false)
    const [playlistIndex, setPlaylist] = useState(0)
    const [currentSong, setCurrentSong] = useState(0)
    const player = useRef(null)
    const tsongs = useMemo(
        () => BGSongList[playlistIndex].length, 
        [playlistIndex]
    )

    const resetSong = () => player.current?.stop()

    const nextSong = () => {
        setPlay(true)
        setCurrentSong(pre => (pre + 1) % tsongs)
    }

    const changePlaylist = index => {

        if(index < 0) 
            index = 0
        else if(index > tsongs)
            index =  tsongs - 1

        setPlaylist(index)
        setCurrentSong(Math.floor(Math.random() * tsongs))
        setPlay(true)
    }


    // all song states
    const BGSongState = useMemo(() => 
        ({playing, playlistIndex, currentSong}), 
        [playing, playlistIndex, currentSong]
    )

    // song control
    const BGSongControl = useMemo(() => (
        {setPlay, nextSong, changePlaylist, resetSong}
    ), [])

    return (
        <SFXBGContext.Provider value={{SFXFuncs, ...BGSongControl, ...BGSongState}}>
            {children}
            <ReactHowler 
            src={`/assets/BG/${BGSongList[playlistIndex][currentSong]}`}
            playing={playing} 
            onEnd={() => nextSong()} volume={vol}
            ref={player}/>
        </SFXBGContext.Provider>
    )
}

// 3. Ready-consumption
export default function useSFXBGContext() { return useContext(SFXBGContext) }