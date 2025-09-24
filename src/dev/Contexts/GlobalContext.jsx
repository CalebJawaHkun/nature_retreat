import { createContext, useContext, useEffect, useMemo, useState, useReducer } from "react"
import { Meditation, Home, BreakMessage, Notebook, CharacterSelect, Breath, GamePlay } from "../Components/comp-barrel"
import AllComps from '../Components/comp-barrel'

const GlobalContext = createContext()

export function GlobalContextProvider({children}) {
    const pageComps = useMemo(
        () => [Home, CharacterSelect, GamePlay, Meditation, Breath, Notebook], 
    [])
    const [pageIndex, setIndex] = useState(0)
    const [selectedChar, setSelectedChar] = useState('')
    const [showBMessage, setBMVisibility] = useState(false)

    const [tutorialsShown, setTS] = useReducer((pre, newV) => pre.includes(newV) ? pre:[...pre, newV], [])
    useEffect(() => console.log(`Shown TS: `, tutorialsShown), [tutorialsShown])

    const stepperShown = index => tutorialsShown.includes(index)

    const isInGamePlay = useMemo(() => pageIndex===2, [pageIndex])
    return (
        <GlobalContext.Provider
        value={{
            pageComps, 
            setIndex, pageIndex, 
            isInGamePlay,
            tutorialsShown, setTS,
            selectedChar, setSelectedChar,
            stepperShown,
            showBMessage, setBMVisibility
        }}>
            {children}
        </GlobalContext.Provider>
    )
}

export default function useGlobalContext() { return useContext(GlobalContext) }