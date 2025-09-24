import CharDat from '../../assets/CompDat/CharDat.json'
import Animator from './Animator'
import { motion } from 'framer-motion'
import { CompContainer, NextCharacter, Button } from './Subcomps'
import { useEffect, useMemo, useReducer } from 'react';
import '../styles/CharacterSelect.css'
import useGlobalContext from '../Contexts/GlobalContext';
import useSFXBGContext from '../Contexts/SFXBGContext';

export default function CharacterSelect() {
    const { setIndex, setSelectedChar } = useGlobalContext()

    const { SFXFuncs } = useSFXBGContext()

    const tchars = useMemo(() => CharDat.length, [CharDat])
    const [index, toNext] = useReducer(
        (prev, isNext) => {
            SFXFuncs.Scroll()
            return (isNext ? prev+1:prev-1+tchars) % tchars
        },
        0
    )
    
    const highlight = useMemo(() => CharDat[index], [index])
    
    const getvisibleIndexes = () => [
        (index - 1 + tchars) % tchars,
        index,
        (index + 1) % tchars
    ]

    const bgColor = color => ({backgroundColor: color})

    const handleSelect = key => {
        console.log(`User selected: ${key}`)
        
        SFXFuncs.Select()
        setSelectedChar(key)
        setIndex(2)
    }

    return (
        <CompContainer addedclass='carouselcon'>
            <h2> Character Select </h2>
            <div className='canvas'>
                {getvisibleIndexes().map((i, pos) => {
                    let { name, key, color } = CharDat[i]
                    const isCenter = (pos === 1)

                    return(
                        <motion.div
                        className='char'
                        key={key}
                        animate={{scale: isCenter ? 1.2 : 1}}
                        exit={{scale: 1, opacity: .5}}
                        transition={{ type: 'spring', stiffness: 200, damping: 15}}
                        style={bgColor(color)}
                        >
                            <h3> {name} </h3>
                            <Animator walk={isCenter} name={key}/>
                        </motion.div>
                    )
                })}
                <NextCharacter next={false} cb={() => toNext(false)}/>
                <NextCharacter next={true} cb={() => toNext(true)}/>
            </div>
            <Button txt="Select" cb={() => handleSelect(highlight.key)} className="charselect"/>
            <div className='chardes' style={bgColor(highlight.color)}>
                <p> {highlight.description} </p>
            </div>
        </CompContainer>
    )
}