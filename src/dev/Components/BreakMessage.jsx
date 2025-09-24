import { useMemo } from 'react'
import Feedbacks from '../../assets/CompDat/Feedback.json'
import FBImgs from '../../assets/FB_Pics/Fb-barrel'
import { CloseX } from './Subcomps'
import '../styles/BreakMessage.css'
import { motion, AnimatePresence } from 'framer-motion'
import useGlobalContext from '../Contexts/GlobalContext'

  const curtainVariants = {
    hidden: {
      height: 0,
      opacity: 0,
      transformOrigin: "top",
    },
    visible: {
      height: '100vh',
      opacity: 1,
      transformOrigin: "top",
      transition: {
        height: { duration: 0.5, ease: [0.25, 0.8, 0.25, 1] },
        opacity: { duration: 0.3 },
      },
    },
    exit: {
      height: 0,
      opacity: 0,
      transformOrigin: "top",
      transition: {
        height: { duration: 0.5, ease: [0.25, 0.8, 0.25, 1] },
        opacity: { duration: 0.2 },
      },
    },
  };

export default function BreakMessage() {

  const {showBMessage, setBMVisibility} = useGlobalContext()

    const getRand = digit => Math.floor(Math.random() * digit)
    const rIndices = useMemo(() => {
      if(showBMessage) 
        return ({img: getRand(FBImgs.length), msg: getRand(Feedbacks.length)})
      }, [showBMessage]
    )

    return (
        <AnimatePresence>
            {showBMessage && 
            <motion.div 
            className="feedbackcon"
            variants={curtainVariants}
            initial="hidden"
            animate="visible"
            exit="exit">
                <div 
                className='msg-card' 
                style={{backgroundImage: `url(${FBImgs[rIndices.img]})`}}>
                    <p> {Feedbacks[rIndices.msg]} </p>
                    <CloseX cb={() => setBMVisibility(false)} di={40}/>
                </div>
            </motion.div>}
        </AnimatePresence>
    )
}