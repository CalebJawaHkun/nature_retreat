import { motion } from "framer-motion";

export default function CustomCursor({pos, src, size=30, holding}) {

  const {x, y} = pos

  return pos && 
             <motion.div
              animate={{ scale: holding ? 1.2:1 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              style={{
                position: "fixed",
                left: x,
                top: y,
                width: `${size}px`,
                height: `${size}px`,
                transform: "translate(-50%, -50%)",
                pointerEvents: "none",
                backgroundImage: `url("${src}")`,
                backgroundSize: 'cover',
                filter: 'drop-shadow(0 0 2px white)'
              }}
            />
}

