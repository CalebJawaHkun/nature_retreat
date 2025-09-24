import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import '../styles/Stepper.css'
import fyis from '../../assets/CompDat/fyis.json'
import { Button } from "./Subcomps";

export default function TutorialBox({pkey}) {

    const messages = useMemo(() => fyis[pkey], [pkey])
    const [step, setStep] = useState(0);
    const nextMessage = () => setStep(step<messages.length-1 ? step+1:-1)

    useEffect(() => { 
        // console.log('The Message: ', JSON.stringify(messages))
        // console.log('Stepper Appeared!')
        setStep(0); }, 
        [pkey]
    )

    return (
           <AnimatePresence mode="wait">
                {step>=0 && (
                <motion.div
                    key={step}
                    initial={{ y: -80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 80, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="stepper-box"
                >
                    <h2> - 0{step + 1} - </h2>
                    <p style={{ fontSize: "16px", marginBottom: "16px" }}>
                    {messages[step]}
                    </p>
                    <Button 
                    txt={step===messages.length-1 ? "Close":"Next"} 
                    className="stepper-but"
                    cb={nextMessage}/>
                </motion.div>
                )}
            </AnimatePresence>
    );
}
