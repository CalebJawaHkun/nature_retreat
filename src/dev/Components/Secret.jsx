import { useEffect, useMemo } from 'react'
import useGlobalContext from '../../dev/Contexts/GlobalContext'
import { AnimatePresence, useAnimation, motion } from 'framer-motion'
import { useReducer } from 'react'
import { Button } from '../../dev/Components/Subcomps'
import useSFXBGContext from '../Contexts/SFXBGContext'
import '../styles/Secret.css'

export default function SecretComp({x, to, position, myColor}) {

    const {SFXFuncs} = useSFXBGContext()

    const {actName, index} = to
    const {setIndex} = useGlobalContext()
    const [isRevealt, setIsRevealt] = useReducer(() => true, false)
    const controls = useAnimation()

    const InOnce = () => {
        if(isRevealt) return

        controls.start({
            scale: 1,
            opacity: 1,
            transition: { type: "spring", stiffness: 300, damping: 20 },
            display: "block",
        })
        SFXFuncs.Pop()
        setIsRevealt()
    }
    
    const checkIfNear = (x, y, radius=40) => Math.abs(x-y) <= radius
    const isNear = useMemo(() => checkIfNear(x, position), [position])
    useEffect(() => {
        //console.log(`${actName}:${isNear}`)
        if(isNear) InOnce()
    }, [isNear])

    

    return (
       <motion.div
            animate={controls}
            initial={{ scale: 0, opacity: 0, display: "none" }}
            style={{
                position: 'absolute',
                left: x,
                backgroundColor: myColor
            }}
            className='secret-con'
        >
        <AnimatePresence>
          {isNear && isRevealt && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}      // hidden + pushed down
              animate={{ opacity: 1, y: 0 }}       // visible + at center
              exit={{ opacity: 0, y: 20 }}         // optional: animate out
              transition={{ duration: 0.4, ease: "easeOut" }}
              style={{backgroundColor: myColor}}
              className='secret-box'
            > 
                <p> {actName} </p>
                <Button txt="Explore" cb={() => {
                  setIndex(index)
                  SFXFuncs.Select()
                }}/>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    )
}