import { SpriteAnimator } from 'react-sprite-animator'
import animals from '../../assets/Sprites/sprite_barrel'
import { useMemo } from 'react'

const spriteConStyle = {
    display: 'inline-block',
    imageRendering: 'pixelated'
}

export default function Animator({fps = 5, name, walk = true, className='', style=null}) {
    let A = animals[name][walk ? 'w' : 'i']
    let { src, di, fs, ds } = A

    // key forces reender
    let mykey = useMemo(() => Math.random().toString(36).substr(2, 9), [walk])
    return (
        <div className={className} style={{...spriteConStyle, ...style}}>
                <SpriteAnimator
                key={mykey}
                sprite={src}
                width={di}
                height={di}
                fps={fps}
                frameCount={fs}
                direction="horizontal"
                scale={ds}
                
            />
        </div>
    )
}
